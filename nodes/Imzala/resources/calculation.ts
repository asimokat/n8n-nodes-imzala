import type { INodeProperties } from 'n8n-workflow';

export const calculationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['calculation'],
			},
		},
		options: [
			{
				name: 'Calculate Deadline',
				value: 'calculateDeadline',
				action: 'Calculate a deadline',
				description:
					'Calculate the last day of a procedural period, including electronic service, judicial and fiscal recess and public holidays',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/sure',
					},
				},
			},
			{
				name: 'Run Calculator',
				value: 'runCalculator',
				action: 'Run a legal calculator',
				description:
					'Calculate interest, attorney fees, employment claims, rent increases, court fees and 14 other legal or tax amounts',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/hesapla',
					},
				},
			},
		],
		default: 'calculateDeadline',
	},
	{
		displayName: 'Service Date',
		name: 'serviceDate',
		type: 'dateTime',
		required: true,
		default: '',
		description:
			'Date the document was served. For electronic service, the date it reached the mailbox.',
		routing: {
			send: {
				type: 'body',
				property: 'teblig_tarihi',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
			},
		},
	},
	{
		displayName: 'Service Method',
		name: 'serviceMethod',
		type: 'options',
		options: [
			{
				name: 'Electronic Service (UETS)',
				value: 'uets',
				description: 'Deemed served at the end of the fifth day',
			},
			{
				name: 'Ordinary Service',
				value: 'normal',
			},
			{
				name: 'Publication, 15 Days',
				value: 'ilanen_15',
			},
			{
				name: 'Publication, 7 Days',
				value: 'ilanen_7',
			},
		],
		default: 'normal',
		description: 'How the document was served',
		routing: {
			send: {
				type: 'body',
				property: 'teblig_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
			},
		},
	},
	{
		displayName: 'Period Type',
		name: 'periodType',
		type: 'options',
		options: [
			{
				name: 'Custom Period',
				value: 'custom',
			},
			{
				name: 'Known Period',
				value: 'known',
				description: 'The length, the procedure and the recess rule come from the statute',
			},
		],
		default: 'known',
		description: 'Whether to pick a known period or to enter one',
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
			},
		},
	},
	{
		displayName: 'Known Period',
		name: 'knownPeriod',
		type: 'options',
		options: [
			{
				name: 'Administrative: Action (İYUK 7)',
				value: 'iyuk_iptal_tam_yargi',
				description: '60 days',
			},
			{
				name: 'Administrative: Action, Urgent Procedure (İYUK 20/A)',
				value: 'iyuk_ivedi_dava',
				description: '30 days',
			},
			{
				name: 'Administrative: Appeal (İYUK 45)',
				value: 'iyuk_istinaf',
				description: '30 days',
			},
			{
				name: 'Administrative: Further Appeal (İYUK 46)',
				value: 'iyuk_temyiz',
				description: '30 days',
			},
			{
				name: 'Civil: Appeal (HMK 345)',
				value: 'hmk_istinaf',
				description: '2 weeks',
			},
			{
				name: 'Civil: Further Appeal (HMK 361)',
				value: 'hmk_temyiz',
				description: '2 weeks',
			},
			{
				name: 'Civil: Reply in Simplified Procedure (HMK 317)',
				value: 'hmk_basit_cevap',
				description: '2 weeks',
			},
			{
				name: 'Civil: Reply to the Claim (HMK 127)',
				value: 'hmk_cevap',
				description: '2 weeks',
			},
			{
				name: 'Constitutional Court: Individual Application',
				value: 'aym_bireysel',
				description: '30 days',
			},
			{
				name: 'Criminal: Appeal (CMK 273)',
				value: 'cmk_istinaf',
				description: '2 weeks',
			},
			{
				name: 'Criminal: Further Appeal (CMK 291)',
				value: 'cmk_temyiz',
				description: '2 weeks',
			},
			{
				name: 'Criminal: Objection (CMK 268)',
				value: 'cmk_itiraz',
				description: '2 weeks',
			},
			{
				name: 'Enforcement: Action After Third Garnishment Notice (İİK 89)',
				value: 'iik_menfi_tespit_89_3',
				description: '15 days',
			},
			{
				name: 'Enforcement: Appeal (İİK 363)',
				value: 'icra_mah_istinaf',
				description: '2 weeks',
			},
			{
				name: 'Enforcement: Complaint Against Valuation (İİK 128)',
				value: 'iik_kiymet_sikayet',
				description: '7 days',
			},
			{
				name: 'Enforcement: Objection to Garnishment Notice (İİK 89)',
				value: 'iik_ihbarname_89_1',
				description: '7 days',
			},
			{
				name: 'Enforcement: Objection to Payment Order (İİK 62)',
				value: 'iik_adi_itiraz',
				description: '7 days',
			},
			{
				name: 'Enforcement: Objection, Bills of Exchange (İİK 168)',
				value: 'iik_kambiyo_itiraz',
				description: '5 days',
			},
			{
				name: 'Enforcement: Request for Attachment (İİK 78)',
				value: 'iik_haciz_isteme_78',
				description: '1 year',
			},
			{
				name: 'Enforcement: Request for Sale (İİK 106)',
				value: 'iik_satis_isteme_106',
				description: '1 year',
			},
			{
				name: 'Enforcement: Validity of Valuation (İİK 128)',
				value: 'iik_kiymet_yenileme',
				description: '2 years',
			},
			{
				name: 'Labor: Appeal (Law 7036, Art. 7)',
				value: 'is_istinaf',
				description: '2 weeks, not extended by the judicial recess',
			},
			{
				name: 'Social Security: Administrative Fine',
				value: 'sgk_idari_para_cezasi',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Social Security: Payment Order',
				value: 'odeme_emri_sgk',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Tax: Action Before the Tax Court (İYUK 7)',
				value: 'iyuk_vergi_dava',
				description: '30 days, suspended during the fiscal recess',
			},
			{
				name: 'Tax: Assessment and Penalty Notice',
				value: 'vergi_ceza_ihbarnamesi',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Tax: Attachment Notice',
				value: 'haciz_bildirisi',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Tax: Failed Settlement Record',
				value: 'uzlasma_vaki_olmadi_tutanagi',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Tax: Invitation to Explain',
				value: 'izaha_davet',
				description: 'Lists the last day of every available remedy',
			},
			{
				name: 'Tax: Payment Order',
				value: 'odeme_emri_vergi',
				description: 'Lists the last day of every available remedy',
			},
		],
		default: 'hmk_istinaf',
		description: 'Step or document that started the period',
		routing: {
			send: {
				type: 'body',
				property: 'belge_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
				periodType: ['known'],
			},
		},
	},
	{
		displayName: 'Period',
		name: 'period',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 2 hafta',
		description:
			'Length of the period in Turkish: gün (days), hafta (weeks), ay (months) or yıl (years)',
		routing: {
			send: {
				type: 'body',
				property: 'sure',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
				periodType: ['custom'],
			},
		},
	},
	{
		displayName: 'Procedure',
		name: 'procedure',
		type: 'options',
		options: [
			{
				name: 'Administrative Application',
				value: 'idari',
			},
			{
				name: 'Administrative Procedure (İYUK)',
				value: 'iyuk',
			},
			{
				name: 'Civil (HMK)',
				value: 'hmk',
			},
			{
				name: 'Criminal (CMK)',
				value: 'cmk',
			},
			{
				name: 'Enforcement and Bankruptcy (İİK)',
				value: 'iik',
			},
			{
				name: 'Tax Procedure (VUK)',
				value: 'vuk',
			},
		],
		default: 'hmk',
		description:
			'Procedural law that governs the period. There is no separate choice for labor cases: pick Civil and turn on Heard During Judicial Recess.',
		routing: {
			send: {
				type: 'body',
				property: 'usuli_rejim',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
				periodType: ['custom'],
			},
		},
	},
	{
		displayName: 'Heard During Judicial Recess',
		name: 'heardDuringRecess',
		type: 'boolean',
		default: false,
		description:
			'Whether the case is heard during the judicial recess (HMK Article 103), such as a claim brought by an employee under an employment contract. The last day is then not extended.',
		routing: {
			send: {
				type: 'body',
				property: 'adli_tatil_istisna',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
				periodType: ['custom'],
			},
		},
	},
	{
		displayName:
			'If the case is heard during the judicial recess and the option above stays off, the calculated last day can be up to five weeks too late.',
		name: 'recessNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['calculateDeadline'],
				periodType: ['custom'],
				heardDuringRecess: [false],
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
				resource: ['calculation'],
				operation: ['calculateDeadline'],
			},
		},
		options: [
			{
				displayName: 'Exempt From Fiscal Recess',
				name: 'exemptFromFiscalRecess',
				type: 'boolean',
				default: false,
				description:
					'Whether the tax is outside the fiscal recess, such as special consumption tax or municipal taxes',
				routing: {
					send: {
						type: 'body',
						property: 'mali_tatil_disi',
					},
				},
			},
			{
				displayName: 'Suspended Days',
				name: 'suspendedDays',
				type: 'number',
				typeOptions: {
					minValue: 0,
				},
				default: 0,
				description:
					'Days to add because the period was suspended, for example during mandatory mediation',
				routing: {
					send: {
						type: 'body',
						property: 'duran_gun',
					},
				},
			},
		],
	},
	{
		displayName: 'Calculator',
		name: 'calculator',
		type: 'options',
		options: [
			{
				name: 'Actuarial Damages',
				value: 'aktuerya',
			},
			{
				name: 'Attorney Fee',
				value: 'vekalet',
				description: 'Statutory attorney fee under the minimum tariff (AAÜT)',
			},
			{
				name: 'Corporate Tax',
				value: 'kurumlar_vergisi',
			},
			{
				name: 'Court Fees',
				value: 'harc',
				description: 'Court and enforcement fees',
			},
			{
				name: 'Employment Claims',
				value: 'iscilik',
				description: 'Severance, notice, leave and overtime pay',
			},
			{
				name: 'Enforcement File Balance',
				value: 'icra_kapak',
			},
			{
				name: 'Inheritance Shares',
				value: 'miras',
			},
			{
				name: 'Interest',
				value: 'faiz',
				description: 'Statutory, commercial, public-debt or custom interest',
			},
			{
				name: 'Limitation Period',
				value: 'zamanasimi',
			},
			{
				name: 'Matrimonial Property',
				value: 'mal_rejimi',
			},
			{
				name: 'Mediation Fee',
				value: 'arabuluculuk',
				description: 'Mediator fee under the mediation tariff',
			},
			{
				name: 'Payroll',
				value: 'bordro',
			},
			{
				name: 'Prison Term',
				value: 'infaz',
			},
			{
				name: 'Prison Term, More Favorable Law',
				value: 'infaz_lehe',
			},
			{
				name: 'Prison Term, Several Sentences',
				value: 'infaz_ictima',
			},
			{
				name: 'Professional Receipt (SMM)',
				value: 'smm',
			},
			{
				name: 'Rent Increase',
				value: 'kira_artis',
				description: 'Highest rent increase allowed by TBK Article 344',
			},
			{
				name: 'Shareholder Loan Interest (Adat)',
				value: 'adat',
			},
			{
				name: 'VAT Withholding',
				value: 'tevkifat',
			},
		],
		default: 'faiz',
		description: 'Amount to calculate',
		routing: {
			send: {
				type: 'body',
				property: 'hesap_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
			},
		},
	},
	{
		displayName: 'Principal',
		name: 'principal',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Principal amount in TRY',
		routing: {
			send: {
				type: 'body',
				property: 'anapara',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['faiz'],
			},
		},
	},
	{
		displayName: 'Start Date',
		name: 'startDate',
		type: 'dateTime',
		required: true,
		default: '',
		description: 'Date the interest starts',
		routing: {
			send: {
				type: 'body',
				property: 'baslangic_tarihi',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['faiz'],
			},
		},
	},
	{
		displayName: 'End Date',
		name: 'endDate',
		type: 'dateTime',
		required: true,
		default: '',
		description: 'Date the interest ends',
		routing: {
			send: {
				type: 'body',
				property: 'bitis_tarihi',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['faiz'],
			},
		},
	},
	{
		displayName: 'Interest Type',
		name: 'interestType',
		type: 'options',
		options: [
			{
				name: 'Commercial, Advance Rate',
				value: 'ticari_avans',
			},
			{
				name: 'Commercial, Rediscount Rate',
				value: 'ticari_reeskont',
			},
			{
				name: 'Custom Rate',
				value: 'ozel',
			},
			{
				name: 'Public Debt, Deferral Interest',
				value: 'tecil_faizi',
			},
			{
				name: 'Public Debt, Late Payment Surcharge',
				value: 'kamu_gecikme_zammi',
			},
			{
				name: 'Statutory',
				value: 'yasal',
			},
			{
				name: 'Tax, Default Interest',
				value: 'vergi_gecikme_faizi',
			},
			{
				name: 'Tax, Voluntary Disclosure Surcharge',
				value: 'pismanlik_zammi',
			},
		],
		default: 'yasal',
		description: 'Rate to apply',
		routing: {
			send: {
				type: 'body',
				property: 'faiz_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['faiz'],
			},
		},
	},
	{
		displayName: 'Yearly Rate',
		name: 'yearlyRate',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Simple interest rate per year, in percent',
		routing: {
			send: {
				type: 'body',
				property: 'ozel_oran',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['faiz'],
				interestType: ['ozel'],
			},
		},
	},
	{
		displayName: 'Amount in Dispute',
		name: 'amountInDispute',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Value of the claim, enforcement file or settlement in TRY',
		routing: {
			send: {
				type: 'body',
				property: 'dava_degeri',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['vekalet', 'arabuluculuk', 'harc'],
			},
		},
	},
	{
		displayName: 'Court',
		name: 'court',
		type: 'options',
		options: [
			{
				name: 'Administrative Court',
				value: 'idare_durusmasiz',
			},
			{
				name: 'Administrative Court, With Hearing',
				value: 'idare_durusmali',
			},
			{
				name: 'Civil Court of First Instance',
				value: 'asliye',
			},
			{
				name: 'Civil Court of Peace',
				value: 'sulh_hukuk',
			},
			{
				name: 'Commercial Court',
				value: 'ticaret_mahkemesi',
			},
			{
				name: 'Consumer Court',
				value: 'tuketici',
			},
			{
				name: 'Enforcement Court',
				value: 'icra_mahkemesi',
			},
			{
				name: 'Enforcement Office',
				value: 'icra_dairesi',
			},
			{
				name: 'Enforcement Office, Eviction',
				value: 'icra_tahliye',
			},
			{
				name: 'High Criminal Court',
				value: 'agir_ceza',
			},
			{
				name: 'Intellectual Property Court',
				value: 'fshhm',
			},
			{
				name: 'Labor Court',
				value: 'is_mahkemesi',
			},
			{
				name: 'Tax Court',
				value: 'vergi_durusmasiz',
			},
			{
				name: 'Tax Court, With Hearing',
				value: 'vergi_durusmali',
			},
		],
		default: 'asliye',
		description: 'Court or office where the matter is handled',
		routing: {
			send: {
				type: 'body',
				property: 'mahkeme_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['vekalet'],
			},
		},
	},
	{
		displayName: 'Dispute Type',
		name: 'disputeType',
		type: 'options',
		options: [
			{
				name: 'Agricultural',
				value: 'tarimsal',
			},
			{
				name: 'Co-Ownership',
				value: 'ortaklik',
			},
			{
				name: 'Commercial',
				value: 'ticari',
			},
			{
				name: 'Consumer',
				value: 'tuketici',
			},
			{
				name: 'Employment',
				value: 'isci',
			},
			{
				name: 'Family',
				value: 'aile',
			},
			{
				name: 'Other',
				value: 'diger',
			},
			{
				name: 'Rent',
				value: 'kira',
			},
			{
				name: 'Voluntary Mediation',
				value: 'ihtiyari',
			},
		],
		default: 'diger',
		description: 'Kind of dispute that was mediated',
		routing: {
			send: {
				type: 'body',
				property: 'uyusmazlik_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['arabuluculuk'],
			},
		},
	},
	{
		displayName: 'Settled',
		name: 'settled',
		type: 'boolean',
		default: true,
		description: 'Whether the mediation ended with a settlement',
		routing: {
			send: {
				type: 'body',
				property: 'anlasma_var_mi',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['arabuluculuk'],
			},
		},
	},
	{
		displayName: 'Fee Type',
		name: 'feeType',
		type: 'options',
		options: [
			{
				name: 'Appeal',
				value: 'istinaf',
			},
			{
				name: 'Enforcement, Collection',
				value: 'icra_tahsil',
			},
			{
				name: 'Enforcement, Opening',
				value: 'icra_takibi',
			},
			{
				name: 'Further Appeal',
				value: 'temyiz',
			},
			{
				name: 'Lawsuit, Fixed Fee',
				value: 'maktu_dava',
			},
			{
				name: 'Lawsuit, Proportional Fee',
				value: 'nispi_dava',
			},
		],
		default: 'nispi_dava',
		description: 'Step the fee is due for',
		routing: {
			send: {
				type: 'body',
				property: 'islem_turu',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['harc'],
			},
		},
	},
	{
		displayName: 'Employment Start',
		name: 'employmentStart',
		type: 'dateTime',
		required: true,
		default: '',
		description: 'First day of employment',
		routing: {
			send: {
				type: 'body',
				property: 'ise_giris_tarihi',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['iscilik'],
			},
		},
	},
	{
		displayName: 'Employment End',
		name: 'employmentEnd',
		type: 'dateTime',
		required: true,
		default: '',
		description: 'Last day of employment',
		routing: {
			send: {
				type: 'body',
				property: 'isten_cikis_tarihi',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['iscilik'],
			},
		},
	},
	{
		displayName: 'Gross Monthly Wage',
		name: 'grossMonthlyWage',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Bare gross wage per month in TRY',
		routing: {
			send: {
				type: 'body',
				property: 'brut_ucret',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['iscilik'],
			},
		},
	},
	{
		displayName: 'Monthly Benefits',
		name: 'monthlyBenefits',
		type: 'number',
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Regular gross benefits per month in TRY, such as meals and transport',
		routing: {
			send: {
				type: 'body',
				property: 'ek_menfaat',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['iscilik'],
			},
		},
	},
	{
		displayName: 'Current Rent',
		name: 'currentRent',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Current monthly rent in TRY',
		routing: {
			send: {
				type: 'body',
				property: 'mevcut_kira',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['kira_artis'],
			},
		},
	},
	{
		displayName: 'Renewal Month',
		name: 'renewalMonth',
		type: 'string',
		default: '',
		placeholder: 'e.g. 2026-10',
		description: 'Month the lease renews, as YYYY-MM. Leave empty for the latest index.',
		routing: {
			send: {
				type: 'body',
				property: 'kira_donemi',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
				calculator: ['kira_artis'],
			},
		},
	},
	{
		displayName: 'More Parameters',
		name: 'moreParameters',
		type: 'json',
		default: '{}',
		description:
			'Further parameters as JSON. The field names are listed in the <a href="https://github.com/asimokat/n8n-nodes-imzala#calculator-parameters">documentation</a>.',
		routing: {
			request: {
				body: '={{ typeof $value === "string" ? JSON.parse($value || "{}") : $value }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['calculation'],
				operation: ['runCalculator'],
			},
		},
	},
];
