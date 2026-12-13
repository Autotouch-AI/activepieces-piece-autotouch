import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const deleteCompanyAction = createAction({
  auth: autotouchAuth,
  name: 'delete_company',
  displayName: 'Delete Company',
  description: 'Delete a company in Autotouch by its ID.',
  props: {
    company_id: Property.ShortText({
      displayName: 'Company ID',
      description: 'Unique identifier of the company to delete.',
      required: true,
    }),
  },
  async run(context) {
    const { company_id } = context.propsValue;
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.POST,
      path: '/companies/delete',
      body: {
        selection: {
          mode: 'ids',
          ids: [company_id],
        },
      },
    });
  },
});
