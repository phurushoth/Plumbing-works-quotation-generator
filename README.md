# USEN Plumbing Works — Quotation Generator v2

Open index.html in a modern browser or serve this directory with `python3 -m http.server 8080` and visit http://localhost:8080. No build or login is required. The GitHub version loads pinned jsPDF and fonts from jsDelivr, so use an internet connection.

## Workflow

1. Try the example or choose New quotation. Catalogue rates and the initial customer are examples. Set real rates and review business details in Settings.
2. Choose From catalogue or Add item. For fixed labour, use quantity 1 and unit Job. Click a description to edit it, or use the row menu to copy or remove it.
3. Add a rupee discount and optional GST percentage. The discount applies before tax. Review the A4 preview, then download or share the PDF.
4. Use Quotations to reopen a document. Click the status badge to track acceptance. Create invoice makes a separate copy. Click the Paid amount to record cumulative receipts.

## Data and limits

Data and sequential numbers are local to one browser profile and origin. Use one device and one tab. Regularly export a JSON backup under Settings. Restore replaces the entire local workspace. Keep backups private. There is no cloud synchronization, authentication or payment processing. Invoices are simple records, with no statutory tax validation. PDF pages are rendered as images to preserve Tamil and ₹ text. Device sharing falls back to downloading a file.

## Quick checks

- The sample starts at ₹9,960. Apply ₹960 discount and 18% GST. The new total should be ₹10,620, including ₹1,620 GST.
- Reload, create an invoice and record ₹5,000 paid. Verify a ₹5,620 balance and the original quotation in history.
- Try repeating items across pages and review the PDF before sending.

Built with vanilla JavaScript, jsPDF, Lucide icons (licence in icons.js), Inter and Noto Sans Tamil.
