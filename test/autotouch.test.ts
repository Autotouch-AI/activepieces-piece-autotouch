import { beforeEach, describe, expect, it, vi } from 'vitest';
import { httpClient, HttpMethod } from '@activepieces/pieces-common';
import { autotouch, autotouchAuth } from '../src';
import { createLeadAction } from '../src/lib/actions/create-lead';
import { deleteLeadAction } from '../src/lib/actions/delete-lead';
import { searchCompaniesAction } from '../src/lib/actions/search-companies';
import { updateCompanyAction } from '../src/lib/actions/update-company';

describe('activepieces-piece-autotouch', () => {
  const sendRequestSpy = vi.spyOn(httpClient, 'sendRequest');

  beforeEach(() => {
    sendRequestSpy.mockReset();
  });

  it('registers the piece with 11 actions', () => {
    expect(autotouch.displayName).toBe('Autotouch');
    expect(Object.keys(autotouch.actions())).toHaveLength(11);
  });

  it('validates API keys via /api/auth/check', async () => {
    sendRequestSpy.mockResolvedValueOnce({
      status: 200,
      headers: {},
      body: { ok: true, user_id: 'usr_123' },
    });

    const result = await autotouchAuth.validate!({
      auth: 'stk_test_placeholder',
      server: {} as never,
    });

    expect(result).toEqual({ valid: true });
    expect(sendRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        method: HttpMethod.GET,
        url: 'https://app.autotouch.ai/api/auth/check',
      }),
    );
  });

  it('creates a lead omitting empty optional fields', async () => {
    sendRequestSpy.mockResolvedValueOnce({
      status: 200,
      headers: {},
      body: { id: 'lead_1', email: 'alex@example.com' },
    });

    const res = await createLeadAction.run({
      auth: { secret_text: 'stk_test_placeholder', type: 'SECRET_TEXT' },
      propsValue: {
        first_name: 'Alex',
        last_name: '',
        email: 'alex@example.com',
        lead_status: 'qualified',
      },
    } as never);

    expect(res).toEqual({ id: 'lead_1', email: 'alex@example.com' });
    expect(sendRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        method: HttpMethod.POST,
        url: 'https://app.autotouch.ai/api/leads/',
        body: {
          first_name: 'Alex',
          email: 'alex@example.com',
          lead_status: 'qualified',
        },
      }),
    );
  });

  it('deletes a lead using POST /api/leads/delete selection payload', async () => {
    sendRequestSpy.mockResolvedValueOnce({
      status: 200,
      headers: {},
      body: { deleted_count: 1 },
    });

    await deleteLeadAction.run({
      auth: { secret_text: 'stk_test_placeholder', type: 'SECRET_TEXT' },
      propsValue: { lead_id: 'lead_42' },
    } as never);

    expect(sendRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        method: HttpMethod.POST,
        url: 'https://app.autotouch.ai/api/leads/delete',
        body: {
          selection: { mode: 'ids', ids: ['lead_42'] },
        },
      }),
    );
  });

  it('searches and updates companies with expected methods', async () => {
    sendRequestSpy.mockResolvedValueOnce({
      status: 200,
      headers: {},
      body: { companies: [], has_more: false, total: 0 },
    });

    await searchCompaniesAction.run({
      auth: { secret_text: 'stk_test_placeholder', type: 'SECRET_TEXT' },
      propsValue: { search: 'Acme', qualified_only: true, limit: 25 },
    } as never);

    expect(sendRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        method: HttpMethod.POST,
        url: 'https://app.autotouch.ai/api/companies/query',
        body: { search: 'Acme', qualified_only: true, limit: 25 },
      }),
    );

    sendRequestSpy.mockResolvedValueOnce({
      status: 200,
      headers: {},
      body: { id: 'co_1', industry: 'Software' },
    });

    await updateCompanyAction.run({
      auth: { secret_text: 'stk_test_placeholder', type: 'SECRET_TEXT' },
      propsValue: { company_id: 'co_1', industry: 'Software' },
    } as never);

    expect(sendRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        method: HttpMethod.PATCH,
        url: 'https://app.autotouch.ai/api/companies/co_1',
        body: { industry: 'Software' },
      }),
    );
  });
});
