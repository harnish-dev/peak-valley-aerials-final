import { createLovableAuth } from '@lovable.dev/cloud-auth-js';

export const lovableCloudAuth = createLovableAuth({
  oauthBrokerUrl: 'https://oauth.lovable.app/initiate',
  supportedOAuthOrigins: ['https://oauth.lovable.app'],
});
