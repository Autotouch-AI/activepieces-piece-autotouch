import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest } from '../common/client';

export const getCompanyAction = createAction({
  auth: autotouchAuth,
  name: 'get_company',
  displayName: 'Get Company',
  description: 'Retrieve a single company from Autotouch by its ID.',
  props: {
    company_id: Property.ShortText({
      displayName: 'Company ID',
      description: 'Unique identifier of the company to fetch.',
      required: true,
    }),
  },
  async run(context) {
    const { company_id } = context.propsValue;
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.GET,
      path: `/companies/${encodeURIComponent(company_id)}`,
    });
  },
});
