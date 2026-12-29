import { initBotId } from 'botid/client/core';

import { captureVisitSource } from '@/lib/attribution/visit-source';
import { installFormFetchGuard } from '@/lib/security/form-fetch-guard';

// Server actions post to the URL of the page that hosts the form.
const FORM_PATHS = ['/contact', '/waitlist'];

initBotId({ protect: FORM_PATHS.map((path) => ({ path, method: 'POST' })) });
installFormFetchGuard(FORM_PATHS);

// Runs once per full page load, before client-side navigation drops the landing URL.
captureVisitSource();
