import type { INodeProperties } from 'n8n-workflow';

export const legalLiteratureDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['legalLiterature'],
			},
		},
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search legal literature',
				description: 'Search theses and journal articles on Turkish law and tax',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/doktrin',
					},
				},
			},
		],
		default: 'search',
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. belirsiz alacak davası',
		description: 'Short Turkish keywords',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
			},
		},
		displayOptions: {
			show: {
				resource: ['legalLiterature'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['legalLiterature'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 20,
				},
				default: 10,
				description: 'Number of results to return, at most 20',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
		],
	},
];
