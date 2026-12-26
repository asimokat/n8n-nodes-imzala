import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { handleResponse } from './shared/handleResponse';
import { agencyRulingDescription } from './resources/agencyRuling';
import { calculationDescription } from './resources/calculation';
import { citationDescription } from './resources/citation';
import { courtDecisionDescription } from './resources/courtDecision';
import { goodsAndServicesTermDescription } from './resources/goodsAndServicesTerm';
import { guideDescription } from './resources/guide';
import { legalLiteratureDescription } from './resources/legalLiterature';
import { legislationDescription } from './resources/legislation';
import { officialDataDescription } from './resources/officialData';
import { officialPublicationDescription } from './resources/officialPublication';
import { researchReportDescription } from './resources/researchReport';

export class Imzala implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'imzala.net',
		name: 'imzala',
		icon: 'file:imzala.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Search Turkish case law, legislation, trademark bulletins and tax rulings, verify citations and calculate deadlines',
		defaults: { name: 'imzala.net' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'imzalaApi', required: true }],
		requestDefaults: {
			baseURL: 'https://mcp.imzala.net',
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
			ignoreHttpStatusErrors: true,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Agency Ruling',
						value: 'agencyRuling',
					},
					{
						name: 'Calculation',
						value: 'calculation',
					},
					{
						name: 'Citation',
						value: 'citation',
					},
					{
						name: 'Court Decision',
						value: 'courtDecision',
					},
					{
						name: 'Goods and Services Term',
						value: 'goodsAndServicesTerm',
					},
					{
						name: 'Guide',
						value: 'guide',
					},
					{
						name: 'Legal Literature',
						value: 'legalLiterature',
					},
					{
						name: 'Legislation',
						value: 'legislation',
					},
					{
						name: 'Official Data',
						value: 'officialData',
					},
					{
						name: 'Official Publication',
						value: 'officialPublication',
					},
					{
						name: 'Research Report',
						value: 'researchReport',
					},
				],
				default: 'courtDecision',
				routing: { output: { postReceive: [handleResponse] } },
			},
			...agencyRulingDescription,
			...calculationDescription,
			...citationDescription,
			...courtDecisionDescription,
			...goodsAndServicesTermDescription,
			...guideDescription,
			...legalLiteratureDescription,
			...legislationDescription,
			...officialDataDescription,
			...officialPublicationDescription,
			...researchReportDescription,
		],
	};
}
