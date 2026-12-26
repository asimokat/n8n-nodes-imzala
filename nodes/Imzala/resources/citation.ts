import type { INodeProperties } from 'n8n-workflow';

export const citationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['citation'],
			},
		},
		options: [
			{
				name: 'Audit Document',
				value: 'auditDocument',
				action: 'Audit all citations in a document',
				description:
					'Check every court citation and quoted passage in a text against the archive. Does not use quota.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/dilekce-denetle',
					},
				},
			},
			{
				name: 'Verify',
				value: 'verify',
				action: 'Verify a citation',
				description:
					'Check whether a cited decision exists and whether its court and date are right. Does not use quota.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/kunye',
					},
				},
			},
			{
				name: 'Verify Quote',
				value: 'verifyQuote',
				action: 'Verify a quote from a court decision',
				description:
					'Check word for word whether a quote appears in the decision and whether it comes from a dissenting opinion. Does not use quota.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/alinti',
					},
				},
			},
		],
		default: 'auditDocument',
	},
	{
		displayName: 'Text',
		name: 'text',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 6,
		},
		default: '',
		placeholder: 'e.g. Yargıtay 9. HD, E. 2023/1532, K. 2024/250 …',
		description: 'Petition, opinion, report or contract to check, up to 50,000 characters',
		routing: {
			send: {
				type: 'body',
				property: 'metin',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['auditDocument'],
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
				resource: ['citation'],
				operation: ['auditDocument'],
			},
		},
		options: [
			{
				displayName: 'Check Quotes',
				name: 'checkQuotes',
				type: 'boolean',
				default: true,
				description: 'Whether to compare quoted passages with the text of the decision',
				routing: {
					send: {
						type: 'body',
						property: 'alinti_kontrol',
					},
				},
			},
			{
				displayName: 'Max Citations',
				name: 'maxCitations',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 50,
				},
				default: 25,
				description: 'Number of different citations to check, at most 50',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
		],
	},
	{
		displayName: 'Case Number',
		name: 'caseNumber',
		type: 'string',
		default: '',
		placeholder: 'e.g. 2023/1532',
		description:
			'Case number (Esas No) or application number. Enter the case number, the decision number or both.',
		routing: {
			send: {
				type: 'body',
				property: 'esas',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verify'],
			},
		},
	},
	{
		displayName: 'Decision Number',
		name: 'decisionNumber',
		type: 'string',
		default: '',
		placeholder: 'e.g. 2024/250',
		description: 'Decision number (Karar No)',
		routing: {
			send: {
				type: 'body',
				property: 'karar',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verify'],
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
				resource: ['citation'],
				operation: ['verify'],
			},
		},
		options: [
			{
				displayName: 'Chamber or Court',
				name: 'court',
				type: 'string',
				default: '',
				placeholder: 'e.g. 9. Hukuk Dairesi',
				description: 'Name of the chamber or court in Turkish',
				routing: {
					send: {
						type: 'body',
						property: 'daire',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Decision Date',
				name: 'decisionDate',
				type: 'string',
				default: '',
				placeholder: 'e.g. 18.01.2024',
				description: 'Claimed date of the decision, compared with the archive',
				routing: {
					send: {
						type: 'body',
						property: 'tarih',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
	{
		displayName: 'Quote',
		name: 'quote',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 3,
		},
		default: '',
		placeholder: 'e.g. iş sözleşmesinin feshi geçersizdir',
		description: 'Passage to look for in the decision, without quotation marks',
		routing: {
			send: {
				type: 'body',
				property: 'alinti',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verifyQuote'],
			},
		},
	},
	{
		displayName: 'Identify By',
		name: 'identifyBy',
		type: 'options',
		options: [
			{
				name: 'Case and Decision Number',
				value: 'numbers',
			},
			{
				name: 'Decision ID',
				value: 'decisionId',
			},
		],
		default: 'decisionId',
		description: 'How to point to the decision',
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verifyQuote'],
			},
		},
	},
	{
		displayName: 'Decision ID',
		name: 'decisionId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 462845200',
		description: 'ID of the decision, as returned by a search or by Verify Citation',
		routing: {
			send: {
				type: 'body',
				property: 'documentId',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verifyQuote'],
				identifyBy: ['decisionId'],
			},
		},
	},
	{
		displayName: 'Case Number',
		name: 'caseNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 2023/1532',
		description: 'Case number (Esas No) or application number',
		routing: {
			send: {
				type: 'body',
				property: 'esas',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verifyQuote'],
				identifyBy: ['numbers'],
			},
		},
	},
	{
		displayName: 'Decision Number',
		name: 'decisionNumber',
		type: 'string',
		default: '',
		placeholder: 'e.g. 2024/250',
		description: 'Decision number (Karar No)',
		routing: {
			send: {
				type: 'body',
				property: 'karar',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['citation'],
				operation: ['verifyQuote'],
				identifyBy: ['numbers'],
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
				resource: ['citation'],
				operation: ['verifyQuote'],
			},
		},
		options: [
			{
				displayName: 'Chamber or Court',
				name: 'court',
				type: 'string',
				default: '',
				placeholder: 'e.g. 9. Hukuk Dairesi',
				description: 'Name of the chamber or court in Turkish',
				routing: {
					send: {
						type: 'body',
						property: 'daire',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
];
