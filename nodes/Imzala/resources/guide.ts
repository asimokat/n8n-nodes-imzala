import type { INodeProperties } from 'n8n-workflow';

export const guideDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['guide'],
			},
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a practice guide',
				description:
					'Retrieve rules for research, drafting and calculation, or steps for Turkish government portals. Does not use quota.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/rehber',
					},
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Topic',
		name: 'topic',
		type: 'options',
		options: [
			{
				name: 'Calculation',
				value: 'hesap',
			},
			{
				name: 'Citations',
				value: 'atif',
			},
			{
				name: 'Drafting Petitions',
				value: 'dilekce',
			},
			{
				name: 'General',
				value: 'genel',
			},
			{
				name: 'Government Portals',
				value: 'portallar',
			},
			{
				name: 'Legislation',
				value: 'mevzuat',
			},
			{
				name: 'Question Check',
				value: 'soru',
			},
			{
				name: 'Research Method',
				value: 'arastirma',
			},
		],
		default: 'genel',
		description: 'Section of the guide',
		routing: {
			send: {
				type: 'body',
				property: 'konu',
			},
		},
		displayOptions: {
			show: {
				resource: ['guide'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. defter beyan',
		description:
			'Portal, screen or software for Government Portals; the legal question for Question Check',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
			},
		},
		displayOptions: {
			show: {
				resource: ['guide'],
				operation: ['get'],
				topic: ['portallar', 'soru'],
			},
		},
	},
];
