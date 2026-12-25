import { initBotId } from 'botid/client/core';

import { installFormFetchGuard } from '@/lib/security/form-fetch-guard';

// Server actions post to the URL of the page that hosts the form.
const FORM_PATHS = ['/contact', '/reviews'];

initBotId({ protect: FORM_PATHS.map((path) => ({ path, method: 'POST' })) });
installFormFetchGuard(FORM_PATHS);
