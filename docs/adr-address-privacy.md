# ADR: Address Privacy for Public Display

**Date**: 2025-11-16 (revised 2026-12-24, `EBL-T-016a`)

**Status**: Accepted (the revision replaces the original "dual address" decision)

## Context

The kennel is a private family home operating as a Service Area Business (SAB). Its street address
is hidden in Google Business Profile and is shared with families only when they schedule a visit (owner rule, Dec 29, 2026).

The original decision hid the address visually but still published it in JSON-LD, and the footer map
and directions link used exact home coordinates. All of that is readable in the page source.

## Decision

1. The public location is the town only: **Falkville, AL 35622**. It is a constant in
   `lib/config/business.ts` and cannot be overridden through environment variables.
2. `LocalBusiness` JSON-LD emits locality, region, postal code, and country. It never emits
   `streetAddress` or `geo`.
3. The map embed and directions link target the town, not coordinates.
4. `NEXT_PUBLIC_CONTACT_ADDRESS`, `NEXT_PUBLIC_CONTACT_LATITUDE`, and
   `NEXT_PUBLIC_CONTACT_LONGITUDE` are retired. Remove them from every environment.
5. Never write the street address or home coordinates in this repository, including docs and tests.

## Consequences

- The home location is no longer exposed by the website, regardless of environment settings.
- The site matches the SAB setup in Google Business Profile.
- The directions link leads to the town. Exact pickup details are sent to families privately.
