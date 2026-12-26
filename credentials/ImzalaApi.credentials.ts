import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ImzalaApi implements ICredentialType {
	name = 'imzalaApi';

	displayName = 'imzala.net API';

	icon: Icon = 'file:../nodes/Imzala/imzala.svg';

	documentationUrl = 'https://github.com/asimokat/n8n-nodes-imzala#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'imz_...',
			description:
				'Personal key that starts with imz_. Create one at <a href="https://mcp.imzala.net/anahtar">mcp.imzala.net/anahtar</a>.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
				'X-Imzala-Istemci': 'n8n',
			},
		},
	};

	// The guide endpoint needs a valid key and does not use quota.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://mcp.imzala.net',
			url: '/v1/rehber',
			method: 'POST',
			body: { konu: 'genel' },
		},
	};
}
