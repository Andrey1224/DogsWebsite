import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { usePathname } from 'next/navigation';
import { vi, describe, it, expect, beforeEach } from 'vitest';

import type { ContactFormState } from '@/app/(site)/(chrome)/contact/actions';

let ContactForm: (typeof import('./contact-form'))['ContactForm'];
const trackEventMock = vi.hoisted(() => vi.fn());
const submitContactInquiryMock = vi.fn<
  (prevState: ContactFormState, formData: FormData) => Promise<ContactFormState>
>(async () => ({
  status: 'success',
  message: 'Thank you for your inquiry!',
}));

// Mock dependencies
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
}));

vi.mock('@/components/analytics-provider', () => ({
  useAnalytics: () => ({
    trackEvent: trackEventMock,
  }),
}));

vi.mock('@/app/(site)/(chrome)/contact/actions', () => ({
  submitContactInquiry: submitContactInquiryMock,
}));

describe('ContactForm', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    submitContactInquiryMock.mockResolvedValue({
      status: 'success',
      message: 'Thank you for your inquiry!',
    });
    (usePathname as ReturnType<typeof vi.fn>).mockReturnValue('/contact');

    vi.resetModules();
    ({ ContactForm } = await import('./contact-form'));
  });

  describe('Rendering', () => {
    it('renders all form fields', () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/how can we help/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /share my inquiry/i })).toBeInTheDocument();
    });

    it('renders with custom heading', () => {
      render(
        <ContactForm
          heading={{
            eyebrow: 'Get in Touch',
            title: 'Contact Us',
            description: "We'd love to hear from you",
          }}
        />,
      );

      expect(screen.getByText('Get in Touch')).toBeInTheDocument();
      expect(screen.getByText('Contact Us')).toBeInTheDocument();
      expect(screen.getByText("We'd love to hear from you")).toBeInTheDocument();
    });

    it('renders without heading when not provided', () => {
      const { container } = render(<ContactForm />);

      expect(container.querySelector('header')).not.toBeInTheDocument();
    });
  });

  describe('Form Fields', () => {
    it('has correct input types', () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/your name/i)).toHaveAttribute('type', 'text');
      expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email');
      expect(screen.getByLabelText(/phone/i)).toHaveAttribute('type', 'tel');
    });

    it('marks required fields correctly', () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/your name/i)).toBeRequired();
      expect(screen.getByLabelText(/email/i)).toBeRequired();
      expect(screen.getByLabelText(/how can we help/i)).toBeRequired();
      expect(screen.getByLabelText(/phone/i)).not.toBeRequired();
    });

    it('has correct placeholders', () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/your name/i)).toHaveAttribute('placeholder', 'Jane Doe');
      expect(screen.getByLabelText(/email/i)).toHaveAttribute('placeholder', 'you@example.com');
      expect(screen.getByLabelText(/phone/i)).toHaveAttribute('placeholder', '+1 (205) 555-1234');
    });

    it('has autocomplete attributes', () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/email/i)).toHaveAttribute('autocomplete', 'email');
      expect(screen.getByLabelText(/phone/i)).toHaveAttribute('autocomplete', 'tel');
    });
  });

  describe('Context Props', () => {
    it('includes puppy context in hidden fields', () => {
      const { container } = render(
        <ContactForm
          context={{
            puppyId: '123',
            puppySlug: 'bella-frenchie',
          }}
        />,
      );

      const puppyIdInput = container.querySelector('input[name="puppyId"]');
      const puppySlugInput = container.querySelector('input[name="puppySlug"]');

      expect(puppyIdInput).toHaveValue('123');
      expect(puppySlugInput).toHaveValue('bella-frenchie');
    });

    it('handles null context values', () => {
      const { container } = render(
        <ContactForm
          context={{
            puppyId: null,
            puppySlug: null,
          }}
        />,
      );

      const puppyIdInput = container.querySelector('input[name="puppyId"]');
      const puppySlugInput = container.querySelector('input[name="puppySlug"]');

      expect(puppyIdInput).toHaveValue('');
      expect(puppySlugInput).toHaveValue('');
    });

    it('includes context path in hidden field', () => {
      (usePathname as ReturnType<typeof vi.fn>).mockReturnValue('/puppies/bella');

      const { container } = render(<ContactForm />);

      const contextPathInput = container.querySelector('input[name="contextPath"]');
      expect(contextPathInput).toHaveValue('/puppies/bella');
    });
  });

  describe('Form Validation', () => {
    it('accepts valid form data', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);

      await user.type(screen.getByLabelText(/your name/i), 'John Doe');
      await user.type(screen.getByLabelText(/email/i), 'john@example.com');
      await user.type(screen.getByLabelText(/phone/i), '+1 205 555 1234');
      await user.type(screen.getByLabelText(/how can we help/i), 'Interested in a puppy');

      const submitButton = screen.getByRole('button', { name: /share my inquiry/i });
      expect(submitButton).not.toBeDisabled();
    });

    it('displays field errors returned from the server action', async () => {
      submitContactInquiryMock.mockResolvedValueOnce({
        status: 'error',
        message: 'Please correct the highlighted fields.',
        fieldErrors: {
          name: 'Name is required',
          email: 'Provide a valid email',
          phone: 'Phone number looks incorrect',
          message: 'Message is required',
        },
      });

      const user = userEvent.setup();
      render(<ContactForm />);

      await user.type(screen.getByLabelText(/your name/i), 'Jane');
      await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
      await user.type(
        screen.getByLabelText(/how can we help/i),
        'We are interested in learning more about your puppies.',
      );
      await user.click(screen.getByRole('button', { name: /share my inquiry/i }));

      expect(await screen.findByText('Name is required')).toBeInTheDocument();
      expect(screen.getByLabelText(/your name/i)).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByText('Provide a valid email')).toBeInTheDocument();
      expect(screen.getByText('Phone number looks incorrect')).toBeInTheDocument();
      expect(screen.getByText('Message is required')).toBeInTheDocument();
      expect(submitContactInquiryMock).toHaveBeenCalled();
    });

    it('allows user to fill out form fields', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/your name/i);
      const emailInput = screen.getByLabelText(/email/i);
      const messageInput = screen.getByLabelText(/how can we help/i);

      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'john@example.com');
      await user.type(messageInput, 'Interested in a puppy');

      expect(nameInput).toHaveValue('John Doe');
      expect(emailInput).toHaveValue('john@example.com');
      expect(messageInput).toHaveValue('Interested in a puppy');
    });
  });

  describe('Retry after an error', () => {
    it.each(['default', 'dark'] as const)(
      'keeps the typed values and sends again without extra steps (%s)',
      async (variant) => {
        submitContactInquiryMock.mockResolvedValueOnce({
          status: 'error',
          message: 'Please correct the highlighted fields.',
          fieldErrors: { phone: 'Phone number looks incorrect' },
        });
        const user = userEvent.setup();
        render(<ContactForm variant={variant} />);

        await user.type(screen.getByLabelText(/your name/i), 'Jane Doe');
        await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
        await user.type(screen.getByLabelText(/how can we help/i), 'Is Bella available?');
        const submit = screen.getByRole('button', { name: /share my inquiry/i });
        await user.click(submit);

        expect(await screen.findByText('Phone number looks incorrect')).toBeInTheDocument();
        expect(submit).toBeEnabled();
        await user.click(submit);

        await screen.findByText('Thank you for your inquiry!');
        const formData = submitContactInquiryMock.mock.calls.at(-1)![1];
        expect(formData.get('name')).toBe('Jane Doe');
        expect(formData.get('message')).toBe('Is Bella available?');
      },
    );

    it('shows a message when the request itself fails', async () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
      submitContactInquiryMock.mockRejectedValueOnce(new Error('network'));
      const user = userEvent.setup();
      render(<ContactForm variant="dark" />);

      await user.type(screen.getByLabelText(/your name/i), 'Jane Doe');
      await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
      await user.type(screen.getByLabelText(/how can we help/i), 'Hello');
      await user.click(screen.getByRole('button', { name: /share my inquiry/i }));

      expect(await screen.findByText(/call or text us instead/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/how can we help/i)).toHaveValue('Hello');
      consoleError.mockRestore();
    });
  });

  describe('Error Handling', () => {
    it('has error rendering mechanism', () => {
      // Test that the component structure supports error display
      // Actual error state is managed by server action and tested in E2E
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/your name/i);
      const emailInput = screen.getByLabelText(/email/i);
      const messageInput = screen.getByLabelText(/how can we help/i);

      // All inputs have aria-invalid set to false initially
      expect(nameInput).toHaveAttribute('aria-invalid', 'false');
      expect(emailInput).toHaveAttribute('aria-invalid', 'false');
      expect(messageInput).toHaveAttribute('aria-invalid', 'false');
    });

    it('shows consent and response time information', () => {
      render(<ContactForm />);

      expect(screen.getByText(/we respond within one business day/i)).toBeInTheDocument();
      expect(
        screen.getByText(/by submitting, you agree to be contacted about this inquiry/i),
      ).toBeInTheDocument();
      expect(screen.queryByText(/future litters/i)).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute(
        'href',
        '/privacy',
      );
    });
  });

  describe('Submit Button', () => {
    it('has submit button with correct initial text', () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole('button', { name: /share my inquiry/i });
      expect(submitButton).toBeInTheDocument();
      expect(submitButton).toHaveAttribute('type', 'submit');
    });

    it('has proper button styling classes', () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole('button', { name: /share my inquiry/i });
      expect(submitButton.className).toContain('rounded-full');
    });
  });

  describe('Accessibility', () => {
    it('has proper label associations', () => {
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/your name/i);
      const emailInput = screen.getByLabelText(/email/i);
      const phoneInput = screen.getByLabelText(/phone/i);
      const messageInput = screen.getByLabelText(/how can we help/i);

      expect(nameInput).toHaveAccessibleName();
      expect(emailInput).toHaveAccessibleName();
      expect(phoneInput).toHaveAccessibleName();
      expect(messageInput).toHaveAccessibleName();
    });

    it('indicates optional field in label', () => {
      render(<ContactForm />);

      expect(screen.getByText(/phone \(optional\)/i)).toBeInTheDocument();
    });

    it('provides consent information', () => {
      render(<ContactForm />);

      expect(screen.getByText(/we respond within one business day/i)).toBeInTheDocument();
      expect(
        screen.getByText(/by submitting, you agree to be contacted about this inquiry/i),
      ).toBeInTheDocument();
    });
  });

  describe('Submission behavior', () => {
    it('submits form data and renders success feedback', async () => {
      const successMessage = 'Custom success message';
      submitContactInquiryMock.mockResolvedValueOnce({
        status: 'success',
        message: successMessage,
      });

      const user = userEvent.setup();
      render(<ContactForm />);

      await user.type(screen.getByLabelText(/your name/i), 'John Doe');
      await user.type(screen.getByLabelText(/email/i), 'john@example.com');
      await user.type(screen.getByLabelText(/phone/i), '+1 205 555 1234');
      await user.type(
        screen.getByLabelText(/how can we help/i),
        'We would like to reserve a puppy later this month.',
      );
      await user.click(screen.getByRole('button', { name: /share my inquiry/i }));

      expect(await screen.findByText(successMessage)).toBeInTheDocument();
      const lastCall = submitContactInquiryMock.mock.calls.at(-1);
      expect(lastCall).toBeDefined();
      if (!lastCall) throw new Error('No calls to submitContactInquiry');
      const formData = lastCall[1];
      expect(formData.get('name')).toBe('John Doe');
      expect(formData.get('email')).toBe('john@example.com');
      expect(formData.get('phone')).toBe('+1 205 555 1234');
      expect(trackEventMock).toHaveBeenCalledWith('generate_lead', {
        context_path: '/contact',
        location: 'contact_page',
        puppy_slug: undefined,
        method: 'contact_form',
      });
    });
  });
});
