import type { INodeProperties } from 'n8n-workflow';

export const agencyRulingDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['agencyRuling'],
			},
		},
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search agency rulings',
				description:
					'Search tax rulings, social security circulars and decisions of Turkish regulators',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/kurum',
					},
				},
			},
		],
		default: 'search',
	},
	{
		displayName: 'Agency',
		name: 'agency',
		type: 'options',
		options: [
			{
				name: 'Advertising Board (Reklam Kurulu)',
				value: 'reklam',
			},
			{
				name: 'All Agencies',
				value: 'hepsi',
			},
			{
				name: 'Banking Regulation Agency (BDDK)',
				value: 'bddk',
			},
			{
				name: 'Capital Markets Board (SPK)',
				value: 'spk',
			},
			{
				name: 'Competition Authority (Rekabet Kurumu)',
				value: 'rekabet',
			},
			{
				name: 'Council of Judges and Prosecutors (HSK)',
				value: 'hsk',
			},
			{
				name: 'Court of Accounts (Sayıştay)',
				value: 'sayistay',
			},
			{
				name: 'Court of Jurisdictional Disputes (Uyuşmazlık Mahkemesi)',
				value: 'uyusmazlik',
			},
			{
				name: 'Customs (Gümrük)',
				value: 'gumruk',
			},
			{
				name: 'Data Protection Authority (KVKK)',
				value: 'kvkk',
			},
			{
				name: 'Financial Crimes Investigation Board (MASAK)',
				value: 'masak',
			},
			{
				name: 'Human Rights and Equality Institution (TİHEK)',
				value: 'tihek',
			},
			{
				name: 'Information Technologies Authority (BTK)',
				value: 'btk',
			},
			{
				name: 'Land Registry (TKGM)',
				value: 'tkgm',
			},
			{
				name: 'Ombudsman (KDK)',
				value: 'kdk',
			},
			{
				name: 'Public Oversight Authority (KGK)',
				value: 'kgk',
			},
			{
				name: 'Public Procurement Authority (KİK)',
				value: 'kik',
			},
			{
				name: 'Revenue Administration (GİB)',
				value: 'gib',
			},
			{
				name: 'Social Security Institution (SGK)',
				value: 'sgk',
			},
			{
				name: 'Trade Registry (Ticaret Sicili)',
				value: 'ticaret_sicili',
			},
			{
				name: 'Union of Accountants (TÜRMOB)',
				value: 'turmob',
			},
			{
				name: 'Union of Bar Associations (TBB)',
				value: 'tbb',
			},
		],
		default: 'hepsi',
		description: 'Agency or board to search',
		routing: {
			send: {
				type: 'body',
				property: 'kurum',
			},
		},
		displayOptions: {
			show: {
				resource: ['agencyRuling'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. binek otomobil kdv indirimi',
		description: 'Short Turkish keywords. Can stay empty when a document number is given.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['agencyRuling'],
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
				resource: ['agencyRuling'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Document Number',
				name: 'documentNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2025/UY.I-2794',
				description: 'Number of the decision, ruling or circular',
				routing: {
					send: {
						type: 'body',
						property: 'karar_no',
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
				displayName: 'Year',
				name: 'year',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2020-2026',
				description: 'Year or range of years',
				routing: {
					send: {
						type: 'body',
						property: 'yil',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
];
