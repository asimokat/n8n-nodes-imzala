"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImzalaApi = void 0;
class ImzalaApi {
    name = 'imzalaApi';
    displayName = 'imzala.net API';
    documentationUrl = 'https://imzala.net/yapay-zeka';
    properties = [
        {
            displayName: 'Personal API Key (imz_...)',
            name: 'apiKey',
            type: 'string',
            typeOptions: { password: true },
            default: '',
            placeholder: 'imz_...',
            description: 'Generate your personal imzala.net API key at https://mcp.imzala.net/anahtar',
        },
    ];
    authenticate = {
        type: 'generic',
        properties: {
            headers: {
                Authorization: '=Bearer {{$credentials.apiKey}}',
                'X-Imzala-Istemci': 'rest',
            },
        },
    };
    test = {
        request: {
            baseURL: 'https://mcp.imzala.net',
            url: '/v1/veri',
            method: 'POST',
            body: {
                tur: 'cetvel',
                kod: 'ASGARI_UCRET',
            },
        },
    };
}
exports.ImzalaApi = ImzalaApi;
