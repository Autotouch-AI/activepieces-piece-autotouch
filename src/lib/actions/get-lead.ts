import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const getLeadAction = createAction({
  auth: autotouchAuth,
  name: 'get_lead',
  displayName: 'Get Lead',
  description: 'Retrieve a single lead from Autotouch by its ID.',
  props: {
    lead_id: Property.ShortText({
      displayName: 'Lead ID',
      description: 'Unique identifier of the lead to fetch.',
      required: true,
    }),
  },
  async run(context) {
    const { lead_id } = context.propsValue;
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.GET,
      path: `/leads/${encodeURIComponent(lead_id)}`,
    });
  },
});
