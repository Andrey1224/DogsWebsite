import { ContactBar } from '@/components/contact-bar';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { CONTACT_CHANNELS } from '@/lib/config/contact';

export default function ChromeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const liveChatEnabled =
    process.env.NEXT_PUBLIC_CRISP_ENABLED === 'true' &&
    Boolean(process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main id="main-content" className="flex-1 overflow-x-clip bg-bg">
          {children}
        </main>
        <SiteFooter />
      </div>
      <ContactBar channels={CONTACT_CHANNELS} liveChatEnabled={liveChatEnabled} />
    </>
  );
}
