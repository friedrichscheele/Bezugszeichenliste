# Word Number Scanner – Word Add-in

A Microsoft Word task-pane add-in that scans document text for **"Word Number"** patterns
(e.g. `Article 12`, `Section 3.4`, `Paragraph 7`) and returns a clickable list.

---

## Files

| File | Purpose |
|------|---------|
| `manifest.xml` | Add-in manifest (registered with Word/Microsoft 365) |
| `taskpane.html` | The full task-pane UI + logic (single self-contained file) |

---

## Quick Start (localhost)

### 1. Serve the files

You need an HTTPS server on `localhost:3000`.  
The easiest way with Node.js:

```bash
npm install -g http-server
http-server . -p 3000 --ssl --cert localhost.crt --key localhost.key
```

Or use [office-addin-dev-certs](https://www.npmjs.com/package/office-addin-dev-certs):

```bash
npm install -g office-addin-dev-certs
office-addin-dev-certs install
npx http-server . -p 3000 -S -C ~/.office-addin-dev-certs/localhost.crt -K ~/.office-addin-dev-certs/localhost.key
```

### 2. Sideload the add-in into Word

**Desktop (Windows)**
1. Open Word → **File → Options → Trust Center → Trust Center Settings → Trusted Add-in Catalogs**
2. Add `https://localhost:3000` as a trusted catalog.
3. Go to **Insert → My Add-ins → Shared Folder**, select **Word Number Scanner**.

**Desktop (Mac)**
1. Copy `manifest.xml` to `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/`
2. Restart Word → **Insert → My Add-ins → Developer Add-ins**.

**Word on the Web (Office 365)**
1. Go to **Insert → Add-ins → Upload My Add-in**.
2. Browse to `manifest.xml` and upload.

---

## How It Works

1. Click **▶ Scan Document** in the task pane.
2. The add-in reads every paragraph via `Word.run` + Office.js.
3. A configurable **regex** (default: `([A-Za-zÄÖÜäöüß]+)\s+(\d+(?:[.,]\d+)?)`) finds all `Word Number` pairs.
4. Results appear as a list showing the matched word, number, paragraph index, and context snippet.
5. Click any result to **jump to and select** that match in the document.
6. Use **Insert List into Doc** or **Copy as Text** to export the results.

---

## Customising the Pattern

The regex is fully editable in the task pane. Examples:

| Pattern | Matches |
|---------|---------|
| `([A-Za-z]+)\s+(\d+)` | `Article 12`, `Figure 3` |
| `(Section\|Article\|Paragraph)\s+(\d+(?:\.\d+)*)` | Only specific words |
| `([A-ZÄÖÜ][a-zäöüß]+)\s+(\d{1,4})` | Capitalised words + 1-4 digit numbers |

---

## Requirements

- Microsoft Word 2016+ (desktop) or Word on the web
- Office.js 1.1+
- A local HTTPS server (for development/sideloading)
