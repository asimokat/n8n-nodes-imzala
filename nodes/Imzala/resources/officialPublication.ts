import type { INodeProperties } from 'n8n-workflow';

export const officialPublicationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['officialPublication'],
			},
		},
		options: [
			{
				name: 'Get Legal Agenda',
				value: 'getLegalAgenda',
				action: 'Get the legal agenda',
				description: 'List pending bills, newly enacted amendments and legal news',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/gundem',
					},
				},
			},
			{
				name: 'Scan Patent and Trademark Bulletins',
				value: 'scanBulletins',
				action: 'Scan patent and trademark bulletins',
				description:
					'Compare a trademark portfolio, owner or attorney against TÜRKPATENT bulletins for similarity and opposition deadlines',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/bulten-tarama',
					},
				},
			},
			{
				name: 'Search Official Gazette',
				value: 'searchGazette',
				action: 'Search the official gazette',
				description:
					'Search every issue of the Turkish Official Gazette (Resmî Gazete) since June 2000',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/rg',
					},
				},
			},
			{
				name: 'Search Patent and Trademark Bulletins',
				value: 'searchBulletins',
				action: 'Search patent and trademark bulletins',
				description:
					'Search the TÜRKPATENT bulletins and see the last day to oppose each publication',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/bulten',
					},
				},
			},
		],
		default: 'searchGazette',
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. asgari ücret',
		description: 'Words to look for, at least 3 characters',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialPublication'],
				operation: ['searchGazette'],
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
				resource: ['officialPublication'],
				operation: ['searchGazette'],
			},
		},
		options: [
			{
				displayName: 'From Date',
				name: 'fromDate',
				type: 'dateTime',
				default: '',
				description: 'First publication date to include',
				routing: {
					send: {
						type: 'body',
						property: 'tarihBas',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Issue Number',
				name: 'issueNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 33419',
				description: 'Number of the gazette issue',
				routing: {
					send: {
						type: 'body',
						property: 'sayi',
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
			{
				displayName: 'Section',
				name: 'section',
				type: 'options',
				options: [
					{
						name: 'Announcements',
						value: 'ilan',
					},
					{
						name: 'Announcements, Repeated Issue',
						value: 'ilan-mukerrer',
					},
					{
						name: 'Main Issue',
						value: 'gunluk',
					},
					{
						name: 'Main Issue, Repeated',
						value: 'gunluk-mukerrer',
					},
				],
				default: 'gunluk',
				description: 'Section of the gazette',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
					},
				},
			},
			{
				displayName: 'To Date',
				name: 'toDate',
				type: 'dateTime',
				default: '',
				description: 'Last publication date to include',
				routing: {
					send: {
						type: 'body',
						property: 'tarihSon',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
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
	{
		displayName: 'Portfolio Trademarks',
		name: 'trademarks',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		placeholder: 'e.g. ASLAN | 29, 30; MAVİ ELMA | 09, 42',
		description:
			'Trademarks to compare, one per line or separated by semicolons as "Mark | Nice Classes | Owner | Registration Date", or a JSON array. Can stay empty when an owner or a representative is given.',
		routing: {
			send: {
				type: 'body',
				property: 'markalar',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialPublication'],
				operation: ['scanBulletins'],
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
				resource: ['officialPublication'],
				operation: ['scanBulletins'],
			},
		},
		options: [
			{
				displayName: 'Bulletin Number',
				name: 'bulletinNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 507 or acik',
				description:
					'Number of the bulletin issue (such as 507 or 506,507) or acik for all issues still open to opposition. Leave empty for the latest issue.',
				routing: {
					send: {
						type: 'body',
						property: 'bultenNo',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Bulletin Type',
				name: 'bulletinType',
				type: 'options',
				options: [
					{
						name: 'Designs',
						value: 'tasarim',
					},
					{
						name: 'Geographical Indications',
						value: 'cografi-isaret',
					},
					{
						name: 'Service by Publication',
						value: 'ilanen-tebligat',
					},
					{
						name: 'Trademarks',
						value: 'marka',
					},
				],
				default: 'marka',
				description: 'Which bulletin category to scan',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
					},
				},
			},
			{
				displayName: 'Max Matches Per Trademark',
				name: 'maxPerTrademark',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 50,
				},
				default: 10,
				description: 'Number of matches to return for each portfolio trademark, at most 50',
				routing: {
					send: {
						type: 'body',
						property: 'markaBasinaLimit',
					},
				},
			},
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 250,
				},
				default: 50,
				description: 'Number of results to return, at most 250',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Minimum Similarity Score',
				name: 'minScore',
				type: 'number',
				typeOptions: {
					minValue: 35,
					maxValue: 95,
				},
				default: 58,
				description: 'Lowest similarity score to include, between 35 and 95',
				routing: {
					send: {
						type: 'body',
						property: 'esikPuan',
					},
				},
			},
			{
				displayName: 'Owner',
				name: 'owner',
				type: 'string',
				default: '',
				placeholder: 'e.g. Acme',
				description: 'Pull earlier trademarks from the register by owner name or owner number',
				routing: {
					send: {
						type: 'body',
						property: 'sahip',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Representative',
				name: 'representative',
				type: 'string',
				default: '',
				placeholder: 'e.g. Yılmaz',
				description: 'Pull earlier trademarks from the register by attorney name',
				routing: {
					send: {
						type: 'body',
						property: 'vekil',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Skip Own Applications',
				name: 'skipOwnApplications',
				type: 'boolean',
				default: true,
				description: 'Whether to exclude bulletin applications filed by the same owner',
				routing: {
					send: {
						type: 'body',
						property: 'kendiBasvurusunuAtla',
					},
				},
			},
		],
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. Gaziantep Baklavası',
		description:
			'Trademark, design or geographical indication. Can stay empty when an owner or a number is given.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialPublication'],
				operation: ['searchBulletins'],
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
				resource: ['officialPublication'],
				operation: ['searchBulletins'],
			},
		},
		options: [
			{
				displayName: 'Application Number',
				name: 'applicationNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2025/163421',
				description: 'Application or registration number',
				routing: {
					send: {
						type: 'body',
						property: 'basvuruNo',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Bulletin Number',
				name: 'bulletinNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 503',
				description: 'Number of the bulletin issue',
				routing: {
					send: {
						type: 'body',
						property: 'bultenNo',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Bulletin Type',
				name: 'bulletinType',
				type: 'options',
				options: [
					{
						name: 'Designs',
						value: 'tasarim',
					},
					{
						name: 'Geographical Indications',
						value: 'cografi-isaret',
					},
					{
						name: 'Patents and Utility Models',
						value: 'patent',
					},
					{
						name: 'Service by Publication',
						value: 'ilanen-tebligat',
					},
					{
						name: 'Trademarks',
						value: 'marka',
					},
				],
				default: 'marka',
				description: 'Which bulletin to search',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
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
				displayName: 'Nice Classes',
				name: 'niceClasses',
				type: 'string',
				default: '',
				placeholder: 'e.g. 09',
				description:
					'Nice classes separated by commas. Only records covering all of them are returned, so run one search per class to watch several classes.',
				routing: {
					send: {
						type: 'body',
						property: 'sinif',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Owner',
				name: 'owner',
				type: 'string',
				default: '',
				placeholder: 'e.g. Acme',
				description: 'Name of the owner',
				routing: {
					send: {
						type: 'body',
						property: 'sahip',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Representative',
				name: 'representative',
				type: 'string',
				default: '',
				placeholder: 'e.g. Yılmaz',
				description: 'Name of the trademark or patent attorney',
				routing: {
					send: {
						type: 'body',
						property: 'vekil',
						value: '={{ $value || undefined }}',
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
	{
		displayName: 'Portfolio Trademarks',
		name: 'trademarks',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		default: '',
		placeholder: 'e.g. ASLAN | 29, 30; MAVİ ELMA | 09, 42',
		description:
			'Trademarks to compare, one per line or separated by semicolons as "Mark | Nice Classes | Owner | Registration Date", or a JSON array. Can stay empty when an owner or a representative is given.',
		routing: {
			send: {
				type: 'body',
				property: 'markalar',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialPublication'],
				operation: ['scanBulletins'],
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
				resource: ['officialPublication'],
				operation: ['scanBulletins'],
			},
		},
		options: [
			{
				displayName: 'Bulletin Number',
				name: 'bulletinNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 507 or acik',
				description:
					'Number of the bulletin issue (such as 507 or 506,507) or acik for all issues still open to opposition. Leave empty for the latest issue.',
				routing: {
					send: {
						type: 'body',
						property: 'bultenNo',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Bulletin Type',
				name: 'bulletinType',
				type: 'options',
				options: [
					{
						name: 'Designs',
						value: 'tasarim',
					},
					{
						name: 'Geographical Indications',
						value: 'cografi-isaret',
					},
					{
						name: 'Service by Publication',
						value: 'ilanen-tebligat',
					},
					{
						name: 'Trademarks',
						value: 'marka',
					},
				],
				default: 'marka',
				description: 'Which bulletin category to scan',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
					},
				},
			},
			{
				displayName: 'Max Matches Per Trademark',
				name: 'maxPerTrademark',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 50,
				},
				default: 10,
				description: 'Number of matches to return for each portfolio trademark, at most 50',
				routing: {
					send: {
						type: 'body',
						property: 'markaBasinaLimit',
					},
				},
			},
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 250,
				},
				default: 50,
				description: 'Number of results to return, at most 250',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Minimum Similarity Score',
				name: 'minScore',
				type: 'number',
				typeOptions: {
					minValue: 35,
					maxValue: 95,
				},
				default: 58,
				description: 'Lowest similarity score to include, between 35 and 95',
				routing: {
					send: {
						type: 'body',
						property: 'esikPuan',
					},
				},
			},
			{
				displayName: 'Owner',
				name: 'owner',
				type: 'string',
				default: '',
				placeholder: 'e.g. Acme',
				description: 'Pull earlier trademarks from the register by owner name or owner number',
				routing: {
					send: {
						type: 'body',
						property: 'sahip',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Representative',
				name: 'representative',
				type: 'string',
				default: '',
				placeholder: 'e.g. Yılmaz',
				description: 'Pull earlier trademarks from the register by attorney name',
				routing: {
					send: {
						type: 'body',
						property: 'vekil',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Skip Own Applications',
				name: 'skipOwnApplications',
				type: 'boolean',
				default: true,
				description: 'Whether to exclude bulletin applications filed by the same owner',
				routing: {
					send: {
						type: 'body',
						property: 'kendiBasvurusunuAtla',
					},
				},
			},
		],
	},
	{
		displayName: 'Topic',
		name: 'topic',
		type: 'string',
		default: '',
		placeholder: 'e.g. TBK 344',
		description: 'Law, article or subject in Turkish. Leave empty for the general agenda.',
		routing: {
			send: {
				type: 'body',
				property: 'konu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialPublication'],
				operation: ['getLegalAgenda'],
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
				resource: ['officialPublication'],
				operation: ['getLegalAgenda'],
			},
		},
		options: [
			{
				displayName: 'Bill Status',
				name: 'billStatus',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'hepsi',
					},
					{
						name: 'Enacted',
						value: 'kanunlasti',
					},
					{
						name: 'In Committee',
						value: 'komisyonda',
					},
					{
						name: 'On the Agenda',
						value: 'gundemde',
					},
				],
				default: 'hepsi',
				description: 'Stage of the bills in parliament',
				routing: {
					send: {
						type: 'body',
						property: 'durum',
					},
				},
			},
			{
				displayName: 'Days Back',
				name: 'daysBack',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 365,
				},
				default: 90,
				description: 'Number of days to look back',
				routing: {
					send: {
						type: 'body',
						property: 'gun',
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
				displayName: 'Source',
				name: 'source',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'hepsi',
					},
					{
						name: 'Bills in Parliament',
						value: 'teklif',
					},
					{
						name: 'Enacted Amendments',
						value: 'kanun',
					},
					{
						name: 'News',
						value: 'haber',
					},
				],
				default: 'hepsi',
				description: 'What to include',
				routing: {
					send: {
						type: 'body',
						property: 'tur',
					},
				},
			},
		],
	},
];
