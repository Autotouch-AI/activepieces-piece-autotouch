import { HttpMethod } from '@activepieces/pieces-common';
import { PieceAuth } from '@activepieces/pieces-framework';
import { autotouchRequest } from './common/client';

const authDescription = `
To authenticate with Autotouch, create a Developer API Key:
1. Sign in to [Autotouch](https://app.autotouch.ai).
2. Open **Settings → Developer API Keys**.
3. Create a key with the scopes you need (\`leads:read\`, \`leads:write\`, \`companies:read\`, \`companies:write\`).
4. Paste the generated \`stk_...\` key here.
`;

export const autotouchAuth = PieceAuth.SecretText({
  displayName: 'API Key',
  description: authDescription,
  required: true,
  validate: async ({ auth }) => {
    try {
      const result = await autotouchRequest<{ ok?: boolean }>({
        apiKey: auth,
        method: HttpMethod.GET,
        path: '/auth/check',
      });
      if (result?.ok) {
        return { valid: true };
      }
      return {
        valid: false,
        error: 'Autotouch API key verification failed.',
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Invalid Autotouch API key.';
      return {
        valid: false,
        error: `Authentication failed: ${message}`,
      };
    }
  },
});
