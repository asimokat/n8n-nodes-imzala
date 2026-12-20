import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class ImzalaApi implements ICredentialType {
  name = 'imzalaApi';
  displayName = 'imzala.net API';
  documentationUrl = 'https://imzala.net/yapay-zeka';
  properties: INodeProperties[] = [
    {
      displayName: 'Personal API Key (imz_...)',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      placeholder: 'imz_...',
      description: 'Generate your personal imzala.net API key at https://mcp.imzala.net/anahtar',
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.apiKey}}',
        'X-Imzala-Istemci': 'rest',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: 'https://mcp.imzala.net',
      url: '/v1/veri',
      method: 'POST',
      body: {
        tur: 'cetvel',
        kod: 'ASGARI_UCRET',
      },
    },
  };
}
