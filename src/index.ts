import { createCustomApiCallAction } from '@activepieces/pieces-common';
import { createPiece, PieceAuth } from '@activepieces/pieces-framework';
import { PieceCategory } from '@activepieces/shared';
import { createCompanyAction } from './lib/actions/create-company';
import { createLeadAction } from './lib/actions/create-lead';
import { deleteCompanyAction } from './lib/actions/delete-company';
import { deleteLeadAction } from './lib/actions/delete-lead';
import { getCompanyAction } from './lib/actions/get-company';
import { getLeadAction } from './lib/actions/get-lead';
import { searchCompaniesAction } from './lib/actions/search-companies';
import { searchLeadsAction } from './lib/actions/search-leads';
import { updateCompanyAction } from './lib/actions/update-company';
import { updateLeadAction } from './lib/actions/update-lead';
import { autotouchAuth } from './lib/auth';
import { AUTOTOUCH_API_BASE_URL } from './lib/common/client';

export const autotouch = createPiece({
  displayName: 'Autotouch',
  description:
    'Outbound sales workspace for managing B2B leads, companies, and outreach workflows.',
  auth: autotouchAuth,
  minimumSupportedRelease: '0.30.0',
  logoUrl: 'https://www.autotouch.ai/icon-512x512.png',
  categories: [PieceCategory.SALES_AND_CRM],
  authors: ['nicolonic'],
  actions: [
    searchLeadsAction,
    getLeadAction,
    createLeadAction,
    updateLeadAction,
    deleteLeadAction,
    searchCompaniesAction,
    getCompanyAction,
    createCompanyAction,
    updateCompanyAction,
    deleteCompanyAction,
    createCustomApiCallAction({
      auth: autotouchAuth,
      baseUrl: () => AUTOTOUCH_API_BASE_URL,
      authMapping: async (auth) => ({
        Authorization: `Bearer ${auth.secret_text}`,
      }),
    }),
  ],
  triggers: [],
});

export { autotouchAuth };
export type AutotouchAuth = typeof autotouchAuth extends ReturnType<
  typeof PieceAuth.SecretText
>
  ? string
  : never;
