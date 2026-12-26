import type { INodeProperties } from 'n8n-workflow';

export const officialDataDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['officialData'],
			},
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get official data',
				description:
					'Retrieve interest rates, price indexes, exchange rates, the tax calendar, VAT rates and official tables with their legal basis',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/veri',
					},
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Data',
		name: 'data',
		type: 'options',
		options: [
			{
				name: 'Exchange Rate',
				value: 'kur',
			},
			{
				name: 'Interest Rate',
				value: 'faiz',
			},
			{
				name: 'Official Table',
				value: 'cetvel',
			},
			{
				name: 'Price Index',
				value: 'endeks',
			},
			{
				name: 'Tax Calendar',
				value: 'takvim',
			},
			{
				name: 'VAT Rate',
				value: 'kdv',
			},
		],
		default: 'cetvel',
		description: 'Kind of data to retrieve',
		routing: {
			send: {
				type: 'body',
				property: 'tur',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Table',
		name: 'table',
		type: 'options',
		options: [
			{
				name: 'Accountant Fee Tariff',
				value: 'SMMM_TARIFE',
			},
			{
				name: 'Bookkeeping Thresholds',
				value: 'DEFTER_HADLERI',
			},
			{
				name: 'Construction Unit Costs',
				value: 'INSAAT_MALIYET',
			},
			{
				name: 'Depreciation Rates',
				value: 'AMORTISMAN',
			},
			{
				name: 'Fines: Labor Law 4857',
				value: 'IPC_4857',
			},
			{
				name: 'Fines: Maritime Labor Law 854',
				value: 'IPC_854',
			},
			{
				name: 'Fines: Occupational Safety Law 6331',
				value: 'IPC_6331',
			},
			{
				name: 'Fines: Press Labor Law 5953',
				value: 'IPC_5953',
			},
			{
				name: 'Fines: Trade Unions Law 6356',
				value: 'IPC_6356',
			},
			{
				name: 'Fines: Work Permits',
				value: 'IPC_CALISMA_IZNI',
			},
			{
				name: 'Income Tax Brackets',
				value: 'GV_TARIFESI',
			},
			{
				name: 'Income Tax Exemptions and Limits',
				value: 'ISTISNA_TUTARLARI',
			},
			{
				name: 'Independent Audit Thresholds',
				value: 'DENETIM_ESIKLERI',
			},
			{
				name: 'Late Payment Interest, Commercial Supply',
				value: 'TTK1530_TEMERRUT',
			},
			{
				name: 'Minimum Wage',
				value: 'ASGARI_UCRET',
			},
			{
				name: 'Revaluation Rate',
				value: 'YENIDEN_DEGERLEME',
			},
			{
				name: 'Severance Pay Cap',
				value: 'KIDEM_TAVANI',
			},
			{
				name: 'Social Security Earnings, Lower Limit',
				value: 'PEK_ALT',
			},
			{
				name: 'Social Security Earnings, Upper Limit',
				value: 'PEK_UST',
			},
			{
				name: 'Social Security Incentive Codes',
				value: 'TESVIK_KODLARI',
			},
			{
				name: 'Social Security Premium Rates',
				value: 'SGK_PRIM_ORANLARI',
			},
			{
				name: 'Stamp Tax on Returns',
				value: 'DAMGA_BEYANNAME',
			},
		],
		default: 'ASGARI_UCRET',
		description: 'Official table to retrieve',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['cetvel'],
			},
		},
	},
	{
		displayName: 'Index',
		name: 'index',
		type: 'options',
		options: [
			{
				name: 'Construction Cost Index',
				value: 'INSAAT',
			},
			{
				name: 'Consumer Price Index (TÜFE)',
				value: 'TUFE',
			},
			{
				name: 'Domestic Producer Price Index (Yİ-ÜFE)',
				value: 'YIUFE',
			},
			{
				name: 'Producer Price Index, Total (ÜFE)',
				value: 'UFE_TOPLAM',
			},
			{
				name: 'Services Producer Price Index (H-ÜFE)',
				value: 'HUFE',
			},
		],
		default: 'TUFE',
		description: 'Price index to retrieve',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['endeks'],
			},
		},
	},
	{
		displayName: 'Rate',
		name: 'rate',
		type: 'options',
		options: [
			{
				name: 'Central Bank Advance Rate (Avans)',
				value: 'avans',
			},
			{
				name: 'Central Bank Rediscount Rate (Reeskont)',
				value: 'reeskont',
			},
			{
				name: 'Public Debt, Deferral Interest',
				value: 'TECIL_FAIZI',
			},
			{
				name: 'Public Debt, Late Payment Surcharge',
				value: 'GECIKME_ZAMMI',
			},
		],
		default: 'avans',
		description:
			'Interest rate to retrieve. For statutory interest use Calculation: Run Calculator.',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['faiz'],
			},
		},
	},
	{
		displayName: 'Currency',
		name: 'currency',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. USD',
		description: 'Three-letter currency code',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['kur'],
			},
		},
	},
	{
		displayName: 'Topic',
		name: 'topic',
		type: 'string',
		default: '',
		placeholder: 'e.g. KDV',
		description: 'Month or tax in Turkish. Leave empty for the next 31 days.',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['takvim'],
			},
		},
	},
	{
		displayName: 'Goods or Service',
		name: 'goodsOrService',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. ekmek',
		description: 'Goods or service in Turkish',
		routing: {
			send: {
				type: 'body',
				property: 'kod',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialData'],
				operation: ['get'],
				data: ['kdv'],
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
				resource: ['officialData'],
				operation: ['get'],
			},
		},
		options: [
			{
				displayName: 'Date or Period',
				name: 'dateOrPeriod',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-10',
				description: 'Day as YYYY-MM-DD or month as YYYY-MM. Leave empty for the latest value.',
				routing: {
					send: {
						type: 'body',
						property: 'tarih',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Number of Periods',
				name: 'numberOfPeriods',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 60,
				},
				default: 1,
				description: 'Number of periods or days to go back, at most 24 for indexes',
				routing: {
					send: {
						type: 'body',
						property: 'adet',
					},
				},
			},
		],
	},
];
