import type { INodeProperties } from 'n8n-workflow';

export const researchReportDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['researchReport'],
			},
		},
		options: [
			{
				name: 'Get Result',
				value: 'getResult',
				action: 'Get the result of a research report',
				description:
					'Retrieve the finished report, or its progress while it is still running. Does not use quota.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/arastirma/sonuc',
					},
				},
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start a research report',
				description:
					'Start a multi-step research on a legal question. The report is ready in about 4 minutes and uses 10 quota units.',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/arastirma',
					},
				},
			},
		],
		default: 'start',
	},
	{
		displayName: 'Question',
		name: 'question',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 4,
		},
		default: '',
		placeholder: 'e.g. kiracının tahliye taahhüdü hangi hâllerde geçersizdir',
		description: 'Legal question in Turkish, up to 1,500 characters',
		routing: {
			send: {
				type: 'body',
				property: 'soru',
			},
		},
		displayOptions: {
			show: {
				resource: ['researchReport'],
				operation: ['start'],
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
				resource: ['researchReport'],
				operation: ['start'],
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
		],
	},
	{
		displayName: 'Report ID',
		name: 'reportId',
		type: 'string',
		required: true,
		default: '',
		description: 'ID returned when the report was started',
		routing: {
			send: {
				type: 'body',
				property: 'isId',
			},
		},
		displayOptions: {
			show: {
				resource: ['researchReport'],
				operation: ['getResult'],
			},
		},
	},
];
