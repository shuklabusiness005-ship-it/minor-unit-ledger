# Minor Unit Ledger

Sum signed amounts exactly and export a two-column CSV using integer minor units.

## Quick start

Save `index.mjs` next to your own ES module and run it with Node.js 22 or later. No dependencies or network access are required.

```js
import { balance, toCSV } from './index.mjs'

const entries = [
  { label: 'Deposit', units: 2500n },
  { label: 'Lunch', units: -725n }
]
balance(entries) // 1775n
toCSV(entries) // label and amount, with CRLF row endings
```

## Behavior and limits

Use one currency with two fractional digits per batch. Amounts must be BigInt values in minor units. CSV labels are quoted, internal quotes doubled and a leading apostrophe added to formula-like labels. Some spreadsheet programs may display that apostrophe. Import labels as text when working with untrusted inputs. CSV output includes a header and a final newline.

## Tests and contributions

Run `node --test index.test.mjs` from the repository root. For bug reports, include a small synthetic example, your Node version and the expected result. Keep real records and personal information out of issues and pull requests.

## License

MIT. See [LICENSE](LICENSE).
