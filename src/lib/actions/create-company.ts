import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import { autotouchRequest, stripEmpty } from '../common/client';

export const createCompanyAction = createAction({
  auth: autotouchAuth,
  name: 'create_company',
  displayName: 'Create Company',
  description: 'Create a new company in Autotouch.',
  props: {
    name: Property.ShortText({
      displayName: 'Company Name',
      required: true,
    }),
    domain: Property.ShortText({
      displayName: 'Domain',
      description: 'Company website domain (for example, acme.com).',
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
    const body = stripEmpty(context.propsValue as Record<string, unknown>);
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.POST,
      path: '/companies/',
      body,
    });
  },
});
