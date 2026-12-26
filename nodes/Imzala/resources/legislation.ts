import type { INodeProperties } from 'n8n-workflow';

export const legislationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['legislation'],
			},
		},
		options: [
			{
				name: 'Get Article Statistics',
				value: 'getArticleStatistics',
				action: 'Get court statistics of a law article',
				description: 'See which courts apply an article and how those cases end',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/madde',
					},
				},
			},
			{
				name: 'Get Text',
				value: 'get',
				action: 'Get the text of a law',
				description: 'Retrieve articles, the table of contents or the full text of a law in force',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/mevzuat/getir',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search legislation',
				description: 'Search laws, presidential decrees, regulations and communiqués in force',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/mevzuat/ara',
					},
				},
			},
			{
				name: 'Search Within a Law',
				value: 'searchWithin',
				action: 'Search within a law',
				description: 'Find the articles of one law or regulation that mention a term',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/mevzuat/icinde',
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
		default: '',
		placeholder: 'e.g. kira bedelinin belirlenmesi',
		description: 'Legal concept in Turkish. Can stay empty when a law number or name is given.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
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
				resource: ['legislation'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Law Name',
				name: 'lawName',
				type: 'string',
				default: '',
				placeholder: 'e.g. Türk Borçlar Kanunu',
				description: 'Name of the law or regulation in Turkish',
				routing: {
					send: {
						type: 'body',
						property: 'mevzuat_adi',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Law Number or Abbreviation',
				name: 'lawNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 6098 or TBK',
				description: 'Number or common Turkish abbreviation of the law',
				routing: {
					send: {
						type: 'body',
						property: 'mevzuat_no',
						value: '={{ $value || undefined }}',
					},
				},
			},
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
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				options: [
					{
						name: 'Act (Kanun)',
						value: 'kanun',
					},
					{
						name: 'All',
						value: 'hepsi',
					},
					{
						name: 'Bylaw (Tüzük)',
						value: 'tuzuk',
					},
					{
						name: 'Circular (Genelge)',
						value: 'genelge',
					},
					{
						name: 'Communiqué (Tebliğ)',
						value: 'teblig',
					},
					{
						name: 'Decree Law (KHK)',
						value: 'khk',
					},
					{
						name: 'Presidential Decision',
						value: 'cb_karar',
					},
					{
						name: 'Presidential Decree (CBK)',
						value: 'cbk',
					},
					{
						name: 'Regulation (Yönetmelik)',
						value: 'yonetmelik',
					},
					{
						name: 'Repealed (Mülga)',
						value: 'mulga',
					},
				],
				default: 'hepsi',
				description: 'Kind of legislation',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
					},
				},
			},
		],
	},
	{
		displayName: 'Identify Law By',
		name: 'identifyLawBy',
		type: 'options',
		options: [
			{
				name: 'Document ID',
				value: 'documentId',
			},
			{
				name: 'Name',
				value: 'name',
			},
			{
				name: 'Number or Abbreviation',
				value: 'number',
			},
		],
		default: 'number',
		description: 'How to point to the law or regulation',
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['searchWithin'],
			},
		},
	},
	{
		displayName: 'Law Number or Abbreviation',
		name: 'lawNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 6098 or TBK',
		description: 'Number or common Turkish abbreviation of the law',
		routing: {
			send: {
				type: 'body',
				property: 'mevzuat_no',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['searchWithin'],
				identifyLawBy: ['number'],
			},
		},
	},
	{
		displayName: 'Law Name',
		name: 'lawName',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Türk Borçlar Kanunu',
		description: 'Name of the law or regulation in Turkish',
		routing: {
			send: {
				type: 'body',
				property: 'mevzuat_adi',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['searchWithin'],
				identifyLawBy: ['name'],
			},
		},
	},
	{
		displayName: 'Document ID',
		name: 'documentId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. mevzuat:KANUN:103273',
		description: 'ID of the law, as returned by Search Legislation',
		routing: {
			send: {
				type: 'body',
				property: 'documentId',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['searchWithin'],
				identifyLawBy: ['documentId'],
			},
		},
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. zamanaşımı',
		description: 'Term to look for in the articles, in Turkish',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['searchWithin'],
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
				resource: ['legislation'],
				operation: ['searchWithin'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 25,
				},
				default: 10,
				description: 'Number of results to return, at most 25',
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
		displayName: 'Identify Law By',
		name: 'identifyLawBy',
		type: 'options',
		options: [
			{
				name: 'Document ID',
				value: 'documentId',
			},
			{
				name: 'Name',
				value: 'name',
			},
			{
				name: 'Number or Abbreviation',
				value: 'number',
			},
		],
		default: 'number',
		description: 'How to point to the law or regulation',
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Law Number or Abbreviation',
		name: 'lawNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 6098 or TBK',
		description: 'Number or common Turkish abbreviation of the law',
		routing: {
			send: {
				type: 'body',
				property: 'mevzuat_no',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
				identifyLawBy: ['number'],
			},
		},
	},
	{
		displayName: 'Law Name',
		name: 'lawName',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Türk Borçlar Kanunu',
		description: 'Name of the law or regulation in Turkish',
		routing: {
			send: {
				type: 'body',
				property: 'mevzuat_adi',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
				identifyLawBy: ['name'],
			},
		},
	},
	{
		displayName: 'Document ID',
		name: 'documentId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. mevzuat:KANUN:103273',
		description: 'ID of the law, as returned by Search Legislation',
		routing: {
			send: {
				type: 'body',
				property: 'documentId',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
				identifyLawBy: ['documentId'],
			},
		},
	},
	{
		displayName: 'Text to Return',
		name: 'textToReturn',
		type: 'options',
		options: [
			{
				name: 'Articles',
				value: 'articles',
				description: 'Does not use quota',
			},
			{
				name: 'Full Text',
				value: 'fullText',
				description: 'Returned in pages',
			},
			{
				name: 'Table of Contents',
				value: 'contents',
				description: 'Does not use quota',
				routing: {
					request: {
						body: {
							icindekiler: true,
						},
					},
				},
			},
		],
		default: 'articles',
		description: 'Which part of the law to return',
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Article Numbers',
		name: 'articleNumbers',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 344',
		description: 'One article, or up to five separated by commas',
		routing: {
			send: {
				type: 'body',
				property: 'madde_no',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
				textToReturn: ['articles'],
			},
		},
	},
	{
		displayName: 'Start Position',
		name: 'startPosition',
		type: 'number',
		typeOptions: {
			minValue: 0,
		},
		default: 0,
		description: 'Character to start from when reading the next page',
		routing: {
			send: {
				type: 'body',
				property: 'baslangic',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['get'],
				textToReturn: ['contents', 'fullText'],
			},
		},
	},
	{
		displayName: 'Law Abbreviation',
		name: 'lawAbbreviation',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. tbk',
		description: 'Common Turkish abbreviation of the law',
		routing: {
			send: {
				type: 'body',
				property: 'kanun',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['getArticleStatistics'],
			},
		},
	},
	{
		displayName: 'Article Number',
		name: 'articleNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 344',
		description: 'Number of the article',
		routing: {
			send: {
				type: 'body',
				property: 'madde',
			},
		},
		displayOptions: {
			show: {
				resource: ['legislation'],
				operation: ['getArticleStatistics'],
			},
		},
	},
];
