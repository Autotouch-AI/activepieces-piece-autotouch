import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const deleteLeadAction = createAction({
  auth: autotouchAuth,
  name: 'delete_lead',
  displayName: 'Delete Lead',
  description: 'Delete a lead in Autotouch by its ID.',
  props: {
    lead_id: Property.ShortText({
      displayName: 'Lead ID',
      description: 'Unique identifier of the lead to delete.',
      required: true,
    }),
  },
  async run(context) {
    const { lead_id } = context.propsValue;
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.POST,
      path: '/leads/delete',
      body: {
        selection: {
          mode: 'ids',
          ids: [lead_id],
        },
      },
    });
  },
});
