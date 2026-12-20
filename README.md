# n8n-nodes-imzala

**GÜNLÜK GÜNCELLENİR, HEP TAZE:** Official [n8n](https://n8n.io/) community node for **[imzala.net](https://imzala.net/yapay-zeka)** — Türkiye's daily-updated legal & tax intelligence archive (`11.7M+` court and regulatory decisions, `18,437+` GİB tax rulings, Official Gazette, TÜRKPATENT trademark/patent bulletins, citation verification, and UETS statutory deadline calculator).

Built with **zero runtime dependencies** and n8n's declarative `routing` architecture (`usableAsTool: true` for n8n AI Agents).

## Operations

- **TÜRKPATENT Marka / Patent Bülteni Ara:** Monitor new trademark, patent, and industrial design publications with SMK opposition deadlines.
- **Resmî Gazete Ara:** Track daily Turkish Official Gazette laws, Presidential decrees, regulations, and communiqués.
- **İçtihat Kelime & Anlam Araması:** Search 11.7M Yargıtay, Danıştay, HGK, İBK, AYM, ECtHR, and regional appeal decisions.
- **GİB Özelgesi & Kurul Kararı Ara:** Search GİB tax rulings, SGK circulars, KVKK, Competition Board, KİK, BDDK, SPK, and TÜRMOB.
- **Dilekçe / Sözleşme Künye ve Alıntı Denetle:** Batch-audit judicial citations and detect dissenting-opinion traps.
- **UETS & Usul Kesin Süre Hesapla:** Deterministic HMK, İİK, İYUK, CMK, VUK, and Labor Court deadline calculation (`+5 days` UETS + judicial/fiscal recess + public holidays).
- **Resmî Vergi Takvimi & Cetvel Getir:** Fetch GİB tax calendar, minimum wage, severance cap, TCMB FX/interest rates, and CPI rent rates.

## Credentials

Generate a Personal API Key (`imz_...`) at [https://mcp.imzala.net/anahtar](https://mcp.imzala.net/anahtar) and paste it into the **imzala.net API** credential in n8n.

## License

[MIT](LICENSE)
