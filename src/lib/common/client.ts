import {
  AuthenticationType,
  httpClient,
  HttpMethod,
  QueryParams,
} from '@activepieces/pieces-common';

export const AUTOTOUCH_API_BASE_URL = 'https://app.autotouch.ai/api';

export const LEAD_STATUS_OPTIONS = [
  { label: 'New', value: 'new' },
  { label: 'Qualified', value: 'qualified' },
  { label: 'Contacting', value: 'contacting' },
  { label: 'Converted', value: 'converted' },
  { label: 'Customer', value: 'customer' },
  { label: 'Unqualified', value: 'unqualified' },
  { label: 'Bad Data', value: 'bad_data' },
  { label: 'Nurture', value: 'nurture' },
  { label: 'Do Not Contact', value: 'do_not_contact' },
];

export function stripEmpty(
  payload: Record<string, unknown>,
): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export async function autotouchRequest<T = unknown>(params: {
  apiKey: string;
  method: HttpMethod;
  path: string;
  body?: unknown;
  queryParams?: QueryParams;
}): Promise<T> {
  const normalizedPath = params.path.startsWith('/')
    ? params.path
    : `/${params.path}`;

  const response = await httpClient.sendRequest<T>({
    method: params.method,
    url: `${AUTOTOUCH_API_BASE_URL}${normalizedPath}`,
    authentication: {
      type: AuthenticationType.BEARER_TOKEN,
      token: params.apiKey,
    },
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: params.body,
    queryParams: params.queryParams,
  });

  return response.body;
}
