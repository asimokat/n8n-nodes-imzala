import {
	NodeApiError,
	type IDataObject,
	type IExecuteSingleFunctions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
	type JsonObject,
} from 'n8n-workflow';

/** Turns the API's error replies into n8n errors that show the reason instead of a generic status text. */
export async function handleResponse(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) return items;

	const body = (response.body ?? {}) as IDataObject;
	const reason = [body.hata, body.error_description, body.error].find(
		(value) => typeof value === 'string' && value !== '',
	) as string | undefined;

	throw new NodeApiError(this.getNode(), body as JsonObject, {
		httpCode: String(response.statusCode),
		message:
			response.statusCode === 401
				? 'imzala.net did not accept the API key'
				: (reason ?? 'imzala.net could not complete the request'),
		description:
			response.statusCode === 401
				? 'Create a key at https://mcp.imzala.net/anahtar and update the credential'
				: undefined,
	});
}
