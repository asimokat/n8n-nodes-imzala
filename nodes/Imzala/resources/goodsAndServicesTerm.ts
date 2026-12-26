import type { INodeProperties } from 'n8n-workflow';

export const goodsAndServicesTermDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['goodsAndServicesTerm'],
			},
		},
		options: [
			{
				name: 'Get Turkish Wording',
				value: 'getTurkishWording',
				action: 'Get turkish wording of goods and services',
				description:
					'Get the official Turkish wording of Nice Classification terms from the WIPO Madrid database',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/mal-hizmet',
					},
				},
			},
		],
		default: 'getTurkishWording',
	},
	{
		displayName: 'Terms',
		name: 'terms',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 3,
		},
		default: '',
		placeholder: 'e.g. 310146; 050076',
		description:
			'Basic numbers or English terms of the WIPO Madrid Goods and Services Manager, separated by semicolons',
		routing: {
			send: {
				type: 'body',
				property: 'liste',
			},
		},
		displayOptions: {
			show: {
				resource: ['goodsAndServicesTerm'],
				operation: ['getTurkishWording'],
			},
		},
	},
];
