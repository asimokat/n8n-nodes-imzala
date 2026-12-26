import type { INodeProperties } from 'n8n-workflow';

export const courtDecisionDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['courtDecision'],
			},
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get the text of a court decision',
				description: 'Retrieve the operative part, a passage or the full text of a decision',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/karar',
					},
				},
			},
			{
				name: 'Get Citations',
				value: 'getCitations',
				action: 'Get citations of a court decision',
				description: 'List the decisions that cite a decision and the decisions it cites',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/atiflar',
					},
				},
			},
			{
				name: 'Get Similar',
				value: 'getSimilar',
				action: 'Get similar court decisions',
				description: 'Find decisions that rest on the same legal basis or that cite this decision',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/benzer',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search court decisions by keyword',
				description: 'Search 11.7 million Turkish court and board decisions with short keywords',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/ara',
					},
				},
			},
			{
				name: 'Search by Meaning',
				value: 'searchByMeaning',
				action: 'Search court decisions by meaning',
				description:
					'Describe the dispute in a Turkish sentence and get the closest decisions. Uses 2 quota units.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/semantik',
					},
				},
			},
			{
				name: 'Search Constitutional Court',
				value: 'searchConstitutionalCourt',
				action: 'Search constitutional court decisions',
				description:
					'Search individual applications and constitutionality reviews of the Turkish Constitutional Court (AYM)',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/aym',
					},
				},
			},
			{
				name: 'Search European Court of Human Rights',
				value: 'searchHumanRightsCourt',
				action: 'Search european court of human rights decisions',
				description:
					'Search Turkish translations and summaries of ECtHR decisions, with HUDOC links',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/aihm',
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
		placeholder: 'e.g. kira tespiti hakkaniyet',
		description:
			'Short Turkish keywords. Full sentences rarely match; use Search by Meaning for those.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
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
				resource: ['courtDecision'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Branch',
				name: 'branch',
				type: 'options',
				options: [
					{
						name: 'Civil',
						value: 'hukuk',
					},
					{
						name: 'Criminal',
						value: 'ceza',
					},
				],
				default: 'hukuk',
				description: 'Branch of the judiciary',
				routing: {
					send: {
						type: 'body',
						property: 'dal',
					},
				},
			},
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
				displayName: 'Cited Article',
				name: 'citedArticle',
				type: 'string',
				default: '',
				placeholder: 'e.g. tbk 344',
				description: 'Statute article the decision relies on, as abbreviation and number',
				routing: {
					send: {
						type: 'body',
						property: 'atif',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Decision Types',
				name: 'decisionTypes',
				type: 'multiOptions',
				options: [
					{
						name: 'Advertising Board',
						value: 'REKLAMKURULU',
					},
					{
						name: 'Banking Regulation Agency (BDDK)',
						value: 'BDDKKARAR',
					},
					{
						name: 'Capital Markets Board (SPK)',
						value: 'SPKKARAR',
					},
					{
						name: 'Competition Authority',
						value: 'REKABETKURUMU',
					},
					{
						name: 'Constitutional Court (AYM)',
						value: 'AYMKARAR',
					},
					{
						name: 'Council of State (Danıştay)',
						value: 'DANISTAYKARAR',
					},
					{
						name: 'Court of Accounts (Sayıştay)',
						value: 'SAYISTAY',
					},
					{
						name: 'Court of Cassation (Yargıtay)',
						value: 'YARGITAYKARARI',
					},
					{
						name: 'Court of Jurisdictional Disputes',
						value: 'UYUSMAZLIK',
					},
					{
						name: 'Data Protection Authority (KVKK)',
						value: 'KVKKKARAR',
					},
					{
						name: 'European Court of Human Rights (AİHM)',
						value: 'AIHM',
					},
					{
						name: 'First Instance Courts',
						value: 'YERELHUKUK',
					},
					{
						name: 'Human Rights and Equality Institution (TİHEK)',
						value: 'TIHEKKARAR',
					},
					{
						name: 'Ombudsman (KDK)',
						value: 'KDKKARAR',
					},
					{
						name: 'Public Procurement Authority (KİK)',
						value: 'KIKKARAR',
					},
					{
						name: 'Regional Courts of Appeal',
						value: 'ISTINAFHUKUK',
					},
					{
						name: 'Social Security Circulars (SGK)',
						value: 'SGKGENELGE',
					},
					{
						name: 'Tax Rulings (GİB Özelge)',
						value: 'OZELGE',
					},
				],
				default: [],
				description: 'Return only these kinds of decisions',
				routing: {
					send: {
						type: 'body',
						property: 'tip',
						value: '={{ $value.join(",") || undefined }}',
					},
				},
			},
			{
				displayName: 'Keyword Distance',
				name: 'keywordDistance',
				type: 'number',
				typeOptions: {
					minValue: 3,
					maxValue: 50,
				},
				default: 15,
				description:
					'Largest number of words between the keywords, for the Near Each Other and In Order match modes',
				routing: {
					send: {
						type: 'body',
						property: 'yakinlik',
					},
				},
			},
			{
				displayName: 'Match Mode',
				name: 'matchMode',
				type: 'options',
				options: [
					{
						name: 'Anywhere in the Decision',
						value: 'genis',
					},
					{
						name: 'Exact Phrase',
						value: 'ibare',
					},
					{
						name: 'In Order and Near Each Other',
						value: 'sirali',
					},
					{
						name: 'Near Each Other',
						value: 'yakin',
					},
				],
				default: 'genis',
				description: 'How the keywords have to appear',
				routing: {
					send: {
						type: 'body',
						property: 'eslesme',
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
				displayName: 'Outcome',
				name: 'outcome',
				type: 'options',
				options: [
					{
						name: 'Accepted (Kabul)',
						value: 'kabul',
					},
					{
						name: 'Affirmed (Onama)',
						value: 'onama',
					},
					{
						name: 'Dismissed (Ret)',
						value: 'red',
					},
					{
						name: 'Reversed (Bozma)',
						value: 'bozma',
					},
				],
				default: 'bozma',
				description: 'Outcome of the decision',
				routing: {
					send: {
						type: 'body',
						property: 'sonuc',
					},
				},
			},
			{
				displayName: 'Page',
				name: 'page',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 5,
				},
				default: 1,
				description: 'Page of results, up to 5',
				routing: {
					send: {
						type: 'body',
						property: 'sayfa',
					},
				},
			},
			{
				displayName: 'Sort By',
				name: 'sortBy',
				type: 'options',
				options: [
					{
						name: 'Authority',
						value: 'otorite',
						description:
							'Unification decisions, general assemblies and the Constitutional Court first',
					},
					{
						name: 'Newest First',
						value: 'tarih',
					},
					{
						name: 'Relevance',
						value: 'alaka',
					},
				],
				default: 'alaka',
				description: 'Order of the results',
				routing: {
					send: {
						type: 'body',
						property: 'sirala',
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
		displayName: 'Question',
		name: 'question',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 3,
		},
		default: '',
		placeholder: 'e.g. işçinin savunması alınmadan yapılan fesih geçerli midir',
		description:
			'The facts or the legal question as a full Turkish sentence. Write Turkish characters (ç, ğ, ı, ö, ş, ü) correctly, because they change the results.',
		routing: {
			send: {
				type: 'body',
				property: 'soru',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
				operation: ['searchByMeaning'],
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
				resource: ['courtDecision'],
				operation: ['searchByMeaning'],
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
						property: 'k',
					},
				},
			},
			{
				displayName: 'Sort By',
				name: 'sortBy',
				type: 'options',
				options: [
					{
						name: 'Authority',
						value: 'otorite',
						description: 'Higher courts first among the closest decisions',
					},
					{
						name: 'Newest First',
						value: 'tarih',
					},
					{
						name: 'Similarity',
						value: 'benzerlik',
					},
				],
				default: 'benzerlik',
				description: 'Order of the results',
				routing: {
					send: {
						type: 'body',
						property: 'sirala',
					},
				},
			},
		],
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
				resource: ['courtDecision'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Text to Return',
		name: 'textToReturn',
		type: 'options',
		options: [
			{
				name: 'Full Text',
				value: 'tam',
				description: 'Long decisions are returned in pages of 25,000 characters',
			},
			{
				name: 'Operative Part',
				value: 'hukum',
				description: 'Does not use quota',
			},
			{
				name: 'Passage Around a Term',
				value: 'kesit',
			},
		],
		default: 'hukum',
		description: 'Which part of the decision to return',
		routing: {
			send: {
				type: 'body',
				property: 'bicim',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Term',
		name: 'term',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. hakkaniyet',
		description: 'Word whose surrounding passage is returned',
		routing: {
			send: {
				type: 'body',
				property: 'terim',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
				operation: ['get'],
				textToReturn: ['kesit'],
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
				resource: ['courtDecision'],
				operation: ['get'],
			},
		},
		options: [
			{
				displayName: 'Exclude Dissenting Opinions',
				name: 'excludeDissent',
				type: 'boolean',
				default: true,
				description: 'Whether to leave out dissenting opinions',
				routing: {
					send: {
						type: 'body',
						property: 'karsiOySuz',
					},
				},
			},
			{
				displayName: 'Exclude Party Statements',
				name: 'excludePartyStatements',
				type: 'boolean',
				default: true,
				description: 'Whether to leave out the claim and defense summaries',
				routing: {
					send: {
						type: 'body',
						property: 'taraflarSiz',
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
				description: 'Character to start from when reading the next page of a full text',
				routing: {
					send: {
						type: 'body',
						property: 'baslangic',
					},
				},
			},
		],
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
				resource: ['courtDecision'],
				operation: ['getSimilar'],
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
				resource: ['courtDecision'],
				operation: ['getSimilar'],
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
			{
				displayName: 'Relation',
				name: 'relation',
				type: 'options',
				options: [
					{
						name: 'Later Decisions Citing It',
						value: 'atifYapanlar',
					},
					{
						name: 'Same Legal Basis',
						value: 'benzer',
					},
				],
				default: 'benzer',
				description: 'How the returned decisions relate to this one',
				routing: {
					send: {
						type: 'body',
						property: 'yon',
					},
				},
			},
		],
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
				resource: ['courtDecision'],
				operation: ['getCitations'],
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
				resource: ['courtDecision'],
				operation: ['getCitations'],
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
				resource: ['courtDecision'],
				operation: ['getCitations'],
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
				resource: ['courtDecision'],
				operation: ['getCitations'],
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
				resource: ['courtDecision'],
				operation: ['getCitations'],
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
				displayName: 'Direction',
				name: 'direction',
				type: 'options',
				options: [
					{
						name: 'Both',
						value: 'hepsi',
					},
					{
						name: 'Cited By',
						value: 'gelen',
					},
					{
						name: 'Cites',
						value: 'giden',
					},
				],
				default: 'hepsi',
				description: 'Which citations to list',
				routing: {
					send: {
						type: 'body',
						property: 'yon',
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
		],
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. mülkiyet hakkı kamulaştırmasız el atma',
		description: 'Right or concept in Turkish. Can stay empty when an application number is given.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
				operation: ['searchConstitutionalCourt'],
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
				resource: ['courtDecision'],
				operation: ['searchConstitutionalCourt'],
			},
		},
		options: [
			{
				displayName: 'Application Number',
				name: 'applicationNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2021/24526',
				description: 'Application number or case number',
				routing: {
					send: {
						type: 'body',
						property: 'basvuru_no',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Decision Number',
				name: 'decisionNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2024/19',
				description: 'Decision number of a constitutionality review',
				routing: {
					send: {
						type: 'body',
						property: 'karar_no',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Decision Type',
				name: 'decisionType',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'hepsi',
					},
					{
						name: 'Constitutionality Review',
						value: 'norm',
					},
					{
						name: 'Individual Application',
						value: 'bireysel',
					},
					{
						name: 'Political Party',
						value: 'siyasi_parti',
					},
				],
				default: 'hepsi',
				description: 'Kind of decision',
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
				displayName: 'Outcome',
				name: 'outcome',
				type: 'options',
				options: [
					{
						name: 'Annulled',
						value: 'iptal',
					},
					{
						name: 'Inadmissible',
						value: 'kabul_edilemezlik',
					},
					{
						name: 'No Violation',
						value: 'ihlal_yok',
					},
					{
						name: 'Rejected',
						value: 'red',
					},
					{
						name: 'Violation',
						value: 'ihlal',
					},
				],
				default: 'ihlal',
				description: 'Outcome of the decision',
				routing: {
					send: {
						type: 'body',
						property: 'sonuc',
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
		displayName: 'Query',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. ifade özgürlüğü',
		description:
			'Concept or type of violation in Turkish. Can stay empty when an application number or a case name is given.',
		routing: {
			send: {
				type: 'body',
				property: 'sorgu',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['courtDecision'],
				operation: ['searchHumanRightsCourt'],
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
				resource: ['courtDecision'],
				operation: ['searchHumanRightsCourt'],
			},
		},
		options: [
			{
				displayName: 'Application Number',
				name: 'applicationNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 24394/05',
				description: 'ECtHR application number',
				routing: {
					send: {
						type: 'body',
						property: 'basvuru_no',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Case Name',
				name: 'caseName',
				type: 'string',
				default: '',
				placeholder: 'e.g. Salduz',
				description: 'Name of the applicant or the case',
				routing: {
					send: {
						type: 'body',
						property: 'dava_adi',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Convention Article',
				name: 'conventionArticle',
				type: 'string',
				default: '',
				placeholder: 'e.g. 6',
				description: 'Article of the European Convention on Human Rights',
				routing: {
					send: {
						type: 'body',
						property: 'sozlesme_maddesi',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Document Type',
				name: 'documentType',
				type: 'options',
				options: [
					{
						name: 'Admissibility Decision',
						value: 'kabul_edilebilirlik',
					},
					{
						name: 'All',
						value: 'hepsi',
					},
					{
						name: 'Communicated Case',
						value: 'bildirim',
					},
					{
						name: 'Judgment',
						value: 'karar',
					},
				],
				default: 'hepsi',
				description: 'Kind of document',
				routing: {
					send: {
						type: 'body',
						property: 'belge_turu',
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
