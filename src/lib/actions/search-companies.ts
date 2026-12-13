import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const searchCompaniesAction = createAction({
  auth: autotouchAuth,
  name: 'search_companies',
  displayName: 'Search Companies',
  description:
    'Search companies in Autotouch by text query with optional qualification filter and cursor pagination.',
  props: {
    search: Property.ShortText({
      displayName: 'Search Query',
      description: 'Optional text query matching company name or domain.',
      required: false,
    }),
    qualified_only: Property.Checkbox({
      displayName: 'Qualified Only',
      description: 'When enabled, return only qualified companies.',
      required: false,
      defaultValue: false,
    }),
    limit: Property.Number({
      displayName: 'Limit',
      description:
        'Maximum number of companies to return (1–100). Defaults to 50.',
      required: false,
      defaultValue: 50,
    }),
    cursor: Property.ShortText({
      displayName: 'Cursor',
      description:
        'Pagination cursor from a previous Search Companies response.',
      required: false,
    }),
  },
  async run(context) {
    const { search, qualified_only, limit, cursor } = context.propsValue;
    const body: Record<string, unknown> = {
      qualified_only: Boolean(qualified_only),
      limit: limit ?? 50,
    };
    if (search) {
      body['search'] = search;
    }
    if (cursor) {
      body['cursor'] = cursor;
    }

    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.POST,
      path: '/companies/query',
      body,
    });
  },
});
