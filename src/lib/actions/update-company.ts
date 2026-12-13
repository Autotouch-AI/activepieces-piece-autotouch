import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest, stripEmpty } from '../common/client';

export const updateCompanyAction = createAction({
  auth: autotouchAuth,
  name: 'update_company',
  displayName: 'Update Company',
  description: 'Update an existing company in Autotouch by its ID.',
  props: {
    company_id: Property.ShortText({
      displayName: 'Company ID',
      description: 'Unique identifier of the company to update.',
      required: true,
    }),
    name: Property.ShortText({
      displayName: 'Company Name',
      required: false,
    }),
    industry: Property.ShortText({
      displayName: 'Industry',
      required: false,
    }),
    employee_count: Property.Number({
      displayName: 'Employee Count',
      required: false,
    }),
    phone: Property.ShortText({
      displayName: 'Phone',
      required: false,
    }),
    linkedin_url: Property.ShortText({
      displayName: 'LinkedIn URL',
      required: false,
    }),
    city: Property.ShortText({
      displayName: 'City',
      required: false,
    }),
    state: Property.ShortText({
      displayName: 'State / Region',
      required: false,
    }),
    country: Property.ShortText({
      displayName: 'Country',
      required: false,
    }),
  },
  async run(context) {
    const { company_id, ...fields } = context.propsValue;
    const body = stripEmpty(fields as Record<string, unknown>);
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.PATCH,
      path: `/companies/${encodeURIComponent(company_id)}`,
      body,
    });
  },
});
