import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { autotouchAuth } from '../auth';
import {
  autotouchRequest,
  LEAD_STATUS_OPTIONS,
  stripEmpty,
} from '../common/client';

export const updateLeadAction = createAction({
  auth: autotouchAuth,
  name: 'update_lead',
  displayName: 'Update Lead',
  description: 'Update an existing lead in Autotouch by its ID.',
  props: {
    lead_id: Property.ShortText({
      displayName: 'Lead ID',
      description: 'Unique identifier of the lead to update.',
      required: true,
    }),
    first_name: Property.ShortText({
      displayName: 'First Name',
      required: false,
    }),
    last_name: Property.ShortText({
      displayName: 'Last Name',
      required: false,
    }),
    email: Property.ShortText({
      displayName: 'Email',
      required: false,
    }),
    title: Property.ShortText({
      displayName: 'Job Title',
      required: false,
    }),
    company_name: Property.ShortText({
      displayName: 'Company Name',
      required: false,
    }),
    company_domain: Property.ShortText({
      displayName: 'Company Domain',
      required: false,
    }),
    linkedin_url: Property.ShortText({
      displayName: 'LinkedIn URL',
      required: false,
    }),
    phone_number: Property.ShortText({
      displayName: 'Phone Number',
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
    lead_status: Property.StaticDropdown({
      displayName: 'Lead Status',
      required: false,
      options: {
        options: LEAD_STATUS_OPTIONS,
      },
    }),
    notes: Property.LongText({
      displayName: 'Notes',
      required: false,
    }),
  },
  async run(context) {
    const { lead_id, ...fields } = context.propsValue;
    const body = stripEmpty(fields as Record<string, unknown>);
    return autotouchRequest({
      apiKey: context.auth.secret_text,
      method: HttpMethod.PUT,
      path: `/leads/${encodeURIComponent(lead_id)}`,
      body,
    });
  },
});
