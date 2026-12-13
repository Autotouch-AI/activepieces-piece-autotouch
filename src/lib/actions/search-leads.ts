import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const searchLeadsAction = createAction({
  auth: autotouchAuth,
  name: 'search_leads',
  displayName: 'Search Leads',
  description: 'Search leads in Autotouch by text query with cursor pagination.',
  props: {
    search: Property.ShortText({
      displayName: 'Search Query',
      description: 'Optional text query matching name, email, title, or company.',
      required: false,
    }),
    limit: Property.Number({
      displayName: 'Limit',
      description: 'Maximum number of leads to return (1–100). Defaults to 50.',
      required: false,
      defaultValue: 50,
    }),
    cursor: Property.ShortText({
      displayName: 'Cursor',
      description: 'Pagination cursor from a previous Search Leads response.',
      required: false,
    }),
  },
  async run(context) {
    const { search, limit, cursor } = context.propsValue;
    const pagination: Record<string, unknown> = {
      limit: limit ?? 50,
    };
    if (cursor) {
      pagination['cursor'] = cursor;
    }

    const body: Record<string, unknown> = { pagination };
    if (search) {
      body['search'] = search;
    }

    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.POST,
      path: '/leads/query',
      body,
    });
  },
});
