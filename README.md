# n8n-nodes-imzala

This is the official n8n community node for [imzala.net](https://imzala.net/yapay-zeka), a Turkish legal research archive.
It brings Turkish law into your workflows: 11.7 million court and regulatory decisions, legislation in force, the Official
Gazette, TÜRKPATENT bulletins and tax rulings. It also checks every case citation in a document against the archive and
calculates procedural deadlines.

The node has no runtime dependencies, works as a tool for n8n AI agents and only reads data.

[Installation](#installation) | [Credentials](#credentials) | [Operations](#operations) | [Example workflows](#example-workflows) | [Output](#output) | [Calculator parameters](#calculator-parameters) | [Limits](#limits) | [Privacy and support](#privacy-and-support) | [Version history](CHANGELOG.md)

## Installation

In n8n open **Settings > Community Nodes > Install** and enter `n8n-nodes-imzala`. See the
[n8n guide](https://docs.n8n.io/integrations/community-nodes/installation/) for other ways to install community nodes.

## Credentials

1. Open [mcp.imzala.net/anahtar](https://mcp.imzala.net/anahtar), enter your email address and confirm it with the 6-digit code.
2. Create a personal key. It starts with `imz_`.
3. In n8n create an **imzala.net API** credential and paste the key. The connection test does not use your quota.

## Operations

| Resource                | Operation                             | What it does                                                                                                                    |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Agency Ruling           | Search                                | Search tax rulings, social security circulars and decisions of Turkish regulators                                               |
| Calculation             | Calculate Deadline                    | Calculate the last day of a procedural period, including electronic service, judicial and fiscal recess and public holidays     |
|                         | Run Calculator                        | Calculate interest, attorney fees, employment claims, rent increases, court fees and 14 other legal or tax amounts              |
| Citation                | Audit Document                        | Check every court citation and quoted passage in a text against the archive. Does not use quota.                                |
|                         | Verify                                | Check whether a cited decision exists and whether its court and date are right. Does not use quota.                             |
|                         | Verify Quote                          | Check word for word whether a quote appears in the decision and whether it comes from a dissenting opinion. Does not use quota. |
| Court Decision          | Search                                | Search 11.7 million Turkish court and board decisions with short keywords                                                       |
|                         | Search by Meaning                     | Describe the dispute in a Turkish sentence and get the closest decisions. Uses 2 quota units.                                   |
|                         | Get                                   | Retrieve the operative part, a passage or the full text of a decision                                                           |
|                         | Get Similar                           | Find decisions that rest on the same legal basis or that cite this decision                                                     |
|                         | Get Citations                         | List the decisions that cite a decision and the decisions it cites                                                              |
|                         | Search Constitutional Court           | Search individual applications and constitutionality reviews of the Turkish Constitutional Court (AYM)                          |
|                         | Search European Court of Human Rights | Search Turkish translations and summaries of ECtHR decisions, with HUDOC links                                                  |
| Goods and Services Term | Get Turkish Wording                   | Get the official Turkish wording of Nice Classification terms from the WIPO Madrid database                                     |
| Guide                   | Get                                   | Retrieve rules for research, drafting and calculation, or steps for Turkish government portals. Does not use quota.             |
| Legal Literature        | Search                                | Search theses and journal articles on Turkish law and tax                                                                       |
| Legislation             | Search                                | Search laws, presidential decrees, regulations and communiqués in force                                                         |
|                         | Search Within a Law                   | Find the articles of one law or regulation that mention a term                                                                  |
|                         | Get Text                              | Retrieve articles, the table of contents or the full text of a law in force                                                     |
|                         | Get Article Statistics                | See which courts apply an article and how those cases end                                                                       |
| Official Data           | Get                                   | Retrieve interest rates, price indexes, exchange rates, the tax calendar, VAT rates and official tables with their legal basis  |
| Official Publication    | Search Official Gazette               | Search every issue of the Turkish Official Gazette (Resmî Gazete) since June 2000                                               |
|                         | Scan Patent and Trademark Bulletins   | Compare a trademark portfolio, owner or attorney against TÜRKPATENT bulletins for similarity and opposition deadlines           |
|                         | Search Patent and Trademark Bulletins | Search the TÜRKPATENT bulletins and see the last day to oppose each publication                                                 |
|                         | Get Legal Agenda                      | List pending bills, newly enacted amendments and legal news                                                                     |
| Research Report         | Start                                 | Start a multi-step research on a legal question. The report is ready in about 4 minutes and uses 10 quota units.                |
|                         | Get Result                            | Retrieve the finished report, or its progress while it is still running. Does not use quota.                                    |

Search terms are in Turkish, because the archive is. Every field description says what to enter and gives an example.

## Example workflows

**Trademark watch.** Schedule Trigger (daily) > imzala.net (_Official Publication: Scan Patent and Trademark Bulletins_, portfolio trademarks = your brand list or owner name) > Send Email. Compares your marks across six similarity criteria and shows the last day to file an opposition.

**Official Gazette digest.** Schedule Trigger (daily) > imzala.net (_Official Publication: Search Official Gazette_, query = `vergi`, from date = `{{ $today }}`) > Slack.

**Citation audit.** Google Drive Trigger (new file) > Extract From File > imzala.net (_Citation: Audit Document_) > If (`{{ $json.ozet.bulunamayan > 0 }}`) > Send Email. You get a warning when a petition cites a decision that is not in the archive.

**Deadline to calendar.** Email Trigger > imzala.net (_Calculation: Calculate Deadline_) > Google Calendar. For electronic service (UETS), five days are added automatically.

**Legal research agent.** Connect the node to the Tool input of an AI Agent and let it search decisions, read them and verify each citation before it answers.

## Output

Each operation returns one item. `metin` holds the result as readable Turkish text with sources; `alet` and `ms` name the tool and the time it took.
The citation operations also return fields you can branch on:

| Operation                | Field      | Values                                                                                                                                                                                                        |
| ------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Citation: Verify         | `durum`    | `var` (found), `merci` (found, but at a different court), `yok` (not in the archive)                                                                                                                          |
| Citation: Verify         | `kayitlar` | Matching decisions with `documentId`, court, numbers, date and outcome                                                                                                                                        |
| Citation: Verify Quote   | `durum`    | `birebir` (exact), `uc_nokta_veya_koseli` (exact apart from ellipses or brackets), `yakin_farkli` (similar), `metinde_yok` (not in the text), `cok_kisa` (too short), `karar_bulunamadi` (decision not found) |
| Citation: Verify Quote   | `karsiOy`  | `true` when the passage comes from a dissenting opinion                                                                                                                                                       |
| Citation: Audit Document | `ozet`     | Counts: `toplamKunye`, `dogrulanan`, `uyarili`, `bulunamayan`, `alintiSorunlu`, `karsiOyTuzagi`                                                                                                               |

"Not in the archive" does not prove that a decision does not exist: many first instance and regional court decisions are never published.

## Calculator parameters

_Calculation: Run Calculator_ shows the main fields for interest, attorney fees, mediation fees, employment claims, rent increases and court
fees. For the other calculators, and for less common options, use **More Parameters** with the field names of the
[API description](https://mcp.imzala.net/openapi.json). Example for a payroll calculation: `{"brut_ucret": 60000, "bordro_yonu": "brutten_nete"}`.

## Limits

Most calls use 1 unit of your quota. _Search by Meaning_ uses 2 and _Research Report: Start_ uses 10. Citation checks, the operative part of a
decision, single law articles, tables of contents, guides and finished research reports do not use quota.
Plans: [imzala.net/fiyatlar](https://imzala.net/fiyatlar).

Results are for research. Check the source text and the calculated date before you rely on them; this is not legal advice.

## Privacy and support

The node sends only the fields you fill in to `https://mcp.imzala.net`, together with your key.
[Privacy](https://imzala.net/api-gizlilik) | [Terms](https://imzala.net/api-kosullar) | [Report an issue](https://github.com/asimokat/n8n-nodes-imzala/issues) | imza@imzala.net

## Compatibility

Tested with n8n 2.50.

## License

[MIT](LICENSE)
