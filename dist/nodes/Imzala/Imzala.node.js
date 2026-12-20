"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Imzala = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class Imzala {
    description = {
        displayName: 'imzala.net Hukuk & Vergi',
        name: 'imzala',
        icon: 'file:imzala.svg',
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"]}}',
        description: 'GÜNLÜK GÜNCELLENİR: 11.7M Türk yargı kararı, TÜRKPATENT marka bülteni, Resmî Gazete, GİB özelgesi, künye doğrulama ve UETS süre hesabı.',
        defaults: {
            name: 'imzala.net',
        },
        usableAsTool: true,
        inputs: [n8n_workflow_1.NodeConnectionTypes.Main],
        outputs: [n8n_workflow_1.NodeConnectionTypes.Main],
        credentials: [
            {
                name: 'imzalaApi',
                required: true,
            },
        ],
        requestDefaults: {
            baseURL: 'https://mcp.imzala.net',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        },
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'TÜRKPATENT Marka / Patent Bülteni Ara',
                        value: 'turkpatentBulletin',
                        action: 'Search TURKPATENT official trademark and patent bulletins',
                        description: 'Daily trademark/patent/design gazette watch with SMK opposition deadline',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/bulten',
                            },
                        },
                    },
                    {
                        name: 'Resmî Gazete Ara',
                        value: 'officialGazette',
                        action: 'Search Turkish Official Gazette',
                        description: 'Search new laws, decrees, regulations, and communiques in Resmî Gazete',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/rg',
                            },
                        },
                    },
                    {
                        name: 'İçtihat Kelime Araması (11,7M Karar)',
                        value: 'searchCaseLaw',
                        action: 'Search 11 7M Turkish court decisions by keyword',
                        description: 'Search Yargıtay, Danıştay, HGK, İBK, AYM, BAM, and board decisions',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/ara',
                            },
                        },
                    },
                    {
                        name: 'Anlam (Semantik) İçtihat Araması',
                        value: 'semanticSearch',
                        action: 'Semantic Turkish legal case search',
                        description: 'Search case law using a natural Turkish legal question',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/semantik',
                            },
                        },
                    },
                    {
                        name: 'GİB Özelgesi & Düzenleyici Kurul Kararı Ara',
                        value: 'searchAgencyRulings',
                        action: 'Search GIB tax rulings and regulatory board decisions',
                        description: 'Search 18,437+ GİB özelgeleri, SGK, KVKK, Rekabet, KİK, BDDK, SPK, TÜRMOB',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/kurum',
                            },
                        },
                    },
                    {
                        name: 'Dilekçe / Sözleşme Künye ve Alıntı Denetle',
                        value: 'auditCitations',
                        action: 'Audit court citations and verbatim quotes in a legal text',
                        description: 'Batch-verify citations and check dissenting-opinion traps against 11.7M decisions',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/dilekce-denetle',
                            },
                        },
                    },
                    {
                        name: 'UETS & Usul Kesin Süre Hesapla',
                        value: 'calculateDeadline',
                        action: 'Calculate statutory Turkish legal and UETS deadlines',
                        description: 'Deterministic HMK, İİK, İYUK, CMK, VUK, and İş deadline engine with UETS +5d and holidays',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/sure',
                            },
                        },
                    },
                    {
                        name: 'Resmî Vergi Takvimi & TCMB / TÜİK Cetveli Getir',
                        value: 'fetchOfficialData',
                        action: 'Fetch GIB tax calendar TCMB rates and official Turkish schedules',
                        description: 'Retrieve tax deadlines, minimum wage, severance cap, CPI rent rate, or interest rates',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/v1/veri',
                            },
                        },
                    },
                ],
                default: 'turkpatentBulletin',
            },
            {
                displayName: 'Arama Sorgusu (Sorgu)',
                name: 'sorgu',
                type: 'string',
                default: '',
                placeholder: 'ör. imzala, belirsiz alacak ıslah, binek otomobil kdv',
                displayOptions: {
                    show: {
                        operation: ['turkpatentBulletin', 'officialGazette', 'searchCaseLaw', 'searchAgencyRulings'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'sorgu',
                    },
                },
            },
            {
                displayName: 'Bülten Türü',
                name: 'bultenTur',
                type: 'options',
                default: 'marka',
                options: [
                    { name: 'Marka Bülteni', value: 'marka' },
                    { name: 'Patent / Faydalı Model', value: 'patent' },
                    { name: 'Tasarım Bülteni', value: 'tasarim' },
                    { name: 'Coğrafi İşaret', value: 'cografi' },
                ],
                displayOptions: {
                    show: {
                        operation: ['turkpatentBulletin'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'tur',
                    },
                },
            },
            {
                displayName: 'Nice Sınıfı (İsteğe Bağlı)',
                name: 'sinif',
                type: 'string',
                default: '',
                placeholder: '9, 35, 42',
                displayOptions: {
                    show: {
                        operation: ['turkpatentBulletin'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'sinif',
                    },
                },
            },
            {
                displayName: 'Doğal Türkçe Hukuki Soru',
                name: 'soru',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'işçinin savunması alınmadan fesih geçerli midir',
                displayOptions: {
                    show: {
                        operation: ['semanticSearch'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'soru',
                    },
                },
            },
            {
                displayName: 'Kurum Kodu',
                name: 'kurum',
                type: 'options',
                default: 'gib',
                options: [
                    { name: 'GİB Özelgeleri (Gelir İdaresi)', value: 'gib' },
                    { name: 'SGK Genelgeleri', value: 'sgk' },
                    { name: 'KVKK Kararları', value: 'kvkk' },
                    { name: 'Rekabet Kurumu', value: 'rekabet' },
                    { name: 'KİK (Kamu İhale Kurulu)', value: 'kik' },
                    { name: 'Sayıştay', value: 'sayistay' },
                    { name: 'BDDK', value: 'bddk' },
                    { name: 'SPK', value: 'spk' },
                    { name: 'TÜRMOB Sirkülerleri', value: 'turmob' },
                ],
                displayOptions: {
                    show: {
                        operation: ['searchAgencyRulings'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'kurum',
                    },
                },
            },
            {
                displayName: 'Denetlenecek Dilekçe / Metin',
                name: 'metin',
                type: 'string',
                typeOptions: { rows: 5 },
                required: true,
                default: '',
                displayOptions: {
                    show: {
                        operation: ['auditCitations'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'metin',
                    },
                },
            },
            {
                displayName: 'Tebliğ veya E-Tebligat Bırakılma Tarihi',
                name: 'tebligTarihi',
                type: 'string',
                required: true,
                default: '',
                placeholder: '2026-12-19',
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'teblig_tarihi',
                    },
                },
            },
            {
                displayName: 'Süre Miktarı',
                name: 'sure',
                type: 'string',
                default: '2 hafta',
                placeholder: '2 hafta, 7 gün, 30 gün',
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'sure',
                    },
                },
            },
            {
                displayName: 'Tebliğ Türü',
                name: 'tebligTuru',
                type: 'options',
                default: 'uets',
                options: [
                    { name: 'UETS Elektronik Tebligat (+5 Gün)', value: 'uets' },
                    { name: 'Fiziki / PTT Tebligatı', value: 'normal' },
                ],
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'teblig_turu',
                    },
                },
            },
            {
                displayName: 'Usul Rejimi',
                name: 'usuliRejim',
                type: 'options',
                default: 'hmk',
                options: [
                    { name: 'HMK (Hukuk)', value: 'hmk' },
                    { name: 'İİK (İcra & İflas)', value: 'iik' },
                    { name: 'İş Mahkemeleri', value: 'is' },
                    { name: 'İYUK (İdare & Vergi)', value: 'iyuk' },
                    { name: 'VUK (Vergi Usul)', value: 'vuk' },
                    { name: 'CMK (Ceza)', value: 'cmk' },
                ],
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'usuli_rejim',
                    },
                },
            },
            {
                displayName: 'Veri Türü',
                name: 'veriTuru',
                type: 'options',
                default: 'takvim',
                options: [
                    { name: 'GİB Resmî Vergi Takvimi', value: 'takvim' },
                    { name: 'Resmî Rakam Cetveli (Asgari Ücret, Kıdem Tavanı, YDO)', value: 'cetvel' },
                    { name: 'Yasal / Avans / Gecikme Faiz Oranları', value: 'faiz' },
                    { name: 'TCMB Döviz Kurları (USD, EUR)', value: 'kur' },
                    { name: 'TÜİK TÜFE / Kira Artış Oranı', value: 'endeks' },
                    { name: 'Resmî KDV & Tevkifat Oranları', value: 'kdv' },
                ],
                displayOptions: {
                    show: {
                        operation: ['fetchOfficialData'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'tur',
                    },
                },
            },
            {
                displayName: 'Seri / Cetvel Kodu (İsteğe Bağlı)',
                name: 'veriKod',
                type: 'string',
                default: '',
                placeholder: 'ASGARI_UCRET, KIDEM_TAVANI, YDO, USD, TUFE_KIRA',
                displayOptions: {
                    show: {
                        operation: ['fetchOfficialData'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'kod',
                    },
                },
            },
            {
                displayName: 'Sonuç Sayısı (Limit)',
                name: 'limit',
                type: 'number',
                typeOptions: { minValue: 1, maxValue: 20 },
                default: 10,
                displayOptions: {
                    show: {
                        operation: ['turkpatentBulletin', 'officialGazette', 'searchCaseLaw', 'searchAgencyRulings'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'limit',
                    },
                },
            },
        ],
    };
}
exports.Imzala = Imzala;
