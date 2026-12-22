"use strict";
const $ = (s) => document.querySelector(s),
  modal = $("dialog"),
  main = $("main");
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (k) =>
  '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  icons[k] +
  "</svg>";
const btn = (action, k, t = "", cls = "plain", title = t || k) =>
  '<button type="button" class="' +
  cls +
  '" data-act="' +
  action +
  '" title="' +
  esc(title) +
  '" aria-label="' +
  esc(title) +
  '">' +
  (k ? icon(k) : "") +
  t +
  "</button>";
const field = (
  label,
  key,
  value = "",
  type = "text",
  i = "",
  attrs = "",
  cls = "",
) =>
  '<label class="' +
  cls +
  '">' +
  label +
  '<span class="inside">' +
  (i ? icon(i) : "") +
  '<input name="' +
  key +
  '" type="' +
  type +
  '" value="' +
  esc(value) +
  '" ' +
  attrs +
  "></span></label>";
const money = (p) =>
  "₹" +
  (p / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const today = () => new Date().toLocaleDateString("sv-SE");
const date = (d) =>
  d
    ? new Date(d + "T12:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
const id = () => crypto.randomUUID?.() || Date.now() + "-" + Math.random();
const units = [
  "Nos",
  "Mtr",
  "Feet",
  "Set",
  "Job",
  "Day",
  "Hour",
  "Kg",
  "Box",
  "Lot",
  "Point",
  "Pair",
];
const options = (vals, v) =>
  vals
    .map(
      (x) => "<option " + (v === x ? "selected" : "") + ">" + x + "</option>",
    )
    .join("");
const item = (name, unit, rate, art, qty = 1) => ({
  name,
  unit,
  rate,
  art,
  qty,
});
const catalogue = [
  item("CPVC Pipe – 1 inch", "Mtr", 180, 0),
  item("PVC Elbow – 90°", "Nos", 45, 1),
  item("Brass Ball Valve", "Nos", 650, 2),
  item("Installation labour", "Job", 2500, 3),
  item("PVC Tee Joint", "Nos", 70, 1),
  item("Water tank fitting", "Job", 1500, 3),
  item("Waste pipe", "Feet", 65, 0),
  item("Bib tap", "Nos", 480, 2),
];
const blank = (n) => ({
  id: id(),
  number: "QT-" + String(n).padStart(4, "0"),
  status: "Draft",
  name: "",
  phone: "",
  address: "",
  date: today(),
  days: 15,
  items: [],
  discount: 0,
  tax: 0,
  notes: "",
  paid: 0,
});
const sample = {
  ...blank(1),
  name: "Arun Kumar",
  phone: "90000 00000",
  address: "12, Gandhi Street, Lawspet, Puducherry",
  items: catalogue
    .slice(0, 4)
    .map((x, i) => ({ ...x, qty: [24, 12, 4, 1][i] })),
  example: true,
};
const key = "usen-workspace-v2";
let db = {
    business: {
      name: "USEN PLUMBING WORKS",
      address:
        "No. 20, 3rd Street, Pudhu Nagar, Thirukkanur, Puducherry – 605501",
      phone: "98944 17026 / 81900 21888",
    },
    customers: [],
    catalogue,
    docs: [sample],
    current: sample.id,
    next: 2,
  },
  local = true;
try {
  db = JSON.parse(localStorage.getItem(key)) || db;
} catch {
  local = false;
}
let q = db.docs.find((x) => x.id === db.current) || db.docs[0],
  page = "Editor",
  timer;
function toast(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3300);
}
function save() {
  db.current = q.id;
  try {
    localStorage.setItem(key, JSON.stringify(db));
    local = true;
  } catch {
    local = false;
  }
  if ($(".saved"))
    $(".saved").innerHTML = local
      ? icon("CircleCheck") + "Saved on device"
      : "Unsaved • export backup";
  if (!local) toast("Storage unavailable. Export a backup in Settings.");
}
function art(n) {
  const parts = [
    '<g transform="rotate(-36 30 30)"><rect x="9" y="18" width="44" height="12" rx="2" fill="url(#metal)"/><ellipse cx="10" cy="24" rx="4" ry="6" fill="#71869b" stroke="#d5dfe8" stroke-width="2"/><rect x="6" y="31" width="44" height="12" rx="2" fill="url(#metal)"/><ellipse cx="7" cy="37" rx="4" ry="6" fill="#597187" stroke="#d5dfe8" stroke-width="2"/><path d="M16 26h34m-37 13h34" stroke="#3893d8"/></g>',
    '<g transform="rotate(-25 30 30)"><path d="M16 44V29Q16 17 29 17H46" fill="none" stroke="#9baec0" stroke-width="19"/><path d="M14 42V28Q14 14 29 14H46" fill="none" stroke="#d4dee6" stroke-width="12"/><path d="M11 42V26Q11 11 29 11H46" fill="none" stroke="white" stroke-width="3"/><rect x="5" y="37" width="22" height="11" fill="#bac9d7"/><ellipse cx="16" cy="48" rx="10" ry="4" fill="#6e849a" stroke="#cfdce6" stroke-width="2"/><rect x="38" y="6" width="10" height="22" fill="url(#metal)"/><ellipse cx="48" cy="17" rx="4" ry="10" fill="#688098" stroke="#cdd9e4" stroke-width="2"/></g>',
    '<g transform="rotate(-23 30 30)"><path fill="#ad7026" d="M23 15h12v16H23z"/><rect x="6" y="26" width="47" height="17" rx="3" fill="url(#gold)"/><rect x="17" y="23" width="24" height="23" rx="5" fill="url(#gold)" stroke="#ae742b"/><path d="M11 26v17m3-17v17m31-17v17m3-17v17" stroke="#966122"/><ellipse cx="6" cy="34.5" rx="4" ry="8" fill="#664519" stroke="#ddb564" stroke-width="2"/><rect x="24" y="12" width="32" height="7" rx="3" fill="#e84335"/><circle cx="29" cy="15" r="3" fill="#cad4de"/></g>',
    '<g transform="translate(7 7) scale(1.9)"><path d="M1 2l5 2 1 4 14 12-3 3L5 10 2 9z" fill="#306cbd"/>' +
      icons.Wrench.replace(
        "<path",
        '<path fill="url(#metal)" stroke="#67788f" stroke-width=".7"',
      ) +
      "</g>",
  ];
  return (
    '<svg class="art" viewBox="0 0 60 60" aria-hidden="true">' +
    parts[n] +
    "</svg>"
  );
}
const amount = (x) =>
  Math.round((Math.round(x.rate * 100) * Math.round(x.qty * 100)) / 100);
function totals(d) {
  const sub = d.items.reduce((a, x) => a + amount(x), 0),
    off = Math.round(d.discount * 100),
    tax = Math.round(((sub - off) * Math.round(d.tax * 100)) / 10000);
  return { sub, off, tax, total: sub - off + tax };
}
function render() {
  $("#head").innerHTML =
    '<svg style="position:absolute;width:0;height:0"><defs>' +
    ["metal", "gold"]
      .map(
        (id, i) =>
          '<linearGradient id="' +
          id +
          '" x2="0" y2="1">' +
          (i
            ? ["#976122", "#ffe59a", "#d89637", "#86551d"]
            : ["#9aaec0", "#fff", "#c4d0da", "#798d9e"]
          )
            .map(
              (c, j) => '<stop offset="' + j / 3 + '" stop-color="' + c + '"/>',
            )
            .join("") +
          "</linearGradient>",
      )
      .join("") +
    '</defs></svg><div class="brand"><img src="logo.svg" alt=""><div><b>USEN</b><small>Plumbing Works</small></div></div><nav>' +
    ["Quotations", "Customers", "Catalogue", "Invoices"]
      .map((x, i) =>
        btn(
          x,
          ["FileText", "Users", "Package", "ReceiptText"][i],
          x,
          page === x || (page === "Editor" && (q.invoice ? i === 3 : i === 0))
            ? "on"
            : "",
        ),
      )
      .join("") +
    '</nav><div class="row">' +
    btn("settings", "Settings", "", "plain", "Settings") +
    '<span class="sep"></span>' +
    btn("settings", "", "UP", "avatar", "Business settings") +
    "</div>";
  if (page !== "Editor") return directory();
  main.innerHTML =
    '<div class="spread title"><div class="row wrap"><h1>' +
    (q.invoice ? "Invoice" : "Quotation") +
    ' <span style="color:#64748b">#' +
    esc(q.number) +
    "</span></h1>" +
    btn(
      "status",
      "",
      esc(q.status) + icon("ChevronDown"),
      "badge" + (q.status === "Draft" ? "" : " blue"),
      "Change status",
    ) +
    '</div><div class="row"><span class="saved"></span>' +
    btn("preview", "Eye", "Preview", "") +
    btn("new", "Plus", "New quotation", "primary") +
    "</div></div>" +
    '<div class="grid"><div class="stack"><section class="card"><div class="spread"><h2>' +
    icon("UserRound") +
    "Customer details" +
    (q.example ? ' <span class="count">Sample</span>' : "") +
    "</h2>" +
    btn("pick", "BookOpen", "Customers", "plain link") +
    '</div><div class="fields customer">' +
    field(
      "Customer name",
      "name",
      q.name,
      "text",
      "UserRound",
      'placeholder="Enter name" maxlength="90"',
    ) +
    field(
      "Phone number",
      "phone",
      q.phone,
      "tel",
      "Phone",
      'placeholder="Enter phone number" maxlength="30"',
    ) +
    field(
      "Site address",
      "address",
      q.address,
      "text",
      "MapPin",
      'placeholder="Enter site address" maxlength="230"',
      "full",
    ) +
    "</div></section>" +
    '<section class="card items"><div class="bar spread"><h2>' +
    icon("Package") +
    'Line items <span class="count">' +
    q.items.length +
    "</span></h2>" +
    btn("browse", "BookOpen", "From catalogue", "plain link") +
    '</div><div class="line head"><span>Item description</span><center>Qty</center><span>Unit</span><span class="right">Rate (₹)</span><span class="right">Amount</span></div>' +
    q.items.map(line).join("") +
    btn("add", "Plus", "Add item", "add") +
    "</section>" +
    '<section class="card"><h2>' +
    icon("NotebookPen") +
    'Notes & terms</h2><textarea name="notes" rows="3" maxlength="1200" placeholder="Add payment terms, exclusions or a message for your customer…">' +
    esc(q.notes) +
    "</textarea></section></div>" +
    '<aside class="stack"><section class="card summary"></section><section class="card"><h2>' +
    icon("CalendarDays") +
    (q.invoice ? "Invoice" : "Quotation") +
    ' details</h2><div class="stack" style="margin-top:18px;gap:15px">' +
    field(
      "Issue date",
      "date",
      q.date,
      "date",
      "",
      'required min="1900-01-01" max="9998-12-31"',
    ) +
    field(
      q.invoice ? "Payment due in (days)" : "Valid for (days)",
      "days",
      q.days,
      "number",
      "",
      'min="0" max="3650" step="1" required',
    ) +
    '<small id="expiry"></small></div></section><div class="row wrap">' +
    btn("duplicate", "Copy", "Duplicate", "plain") +
    (!q.invoice
      ? btn("convert", "ReceiptText", "Create invoice", "plain link")
      : "") +
    "</div>" +
    (q.example
      ? "<small>Sample quotation • Start a new quotation for a blank form.</small>"
      : "") +
    "</aside></div>";
  summary();
  save();
}
function line(x, i) {
  return (
    '<div class="line"><button class="product plain" data-act="edit:' +
    i +
    '">' +
    art(x.art) +
    "<span>" +
    esc(x.name) +
    "</span></button>" +
    ["qty", "unit", "rate"]
      .map(
        (k, j) =>
          '<div><span class="narrow">' +
          ["Qty", "Unit", "Rate (₹)"][j] +
          "</span>" +
          (j === 1
            ? '<select aria-label="Unit" data-i="' +
              i +
              '" name="unit">' +
              options(units, x.unit) +
              "</select>"
            : '<input aria-label="' +
              k +
              '" data-i="' +
              i +
              '" name="' +
              k +
              '" class="' +
              (j ? "right" : "") +
              '" type="number" inputmode="decimal" min="' +
              (j ? 0 : 0.01) +
              '" max="' +
              (j ? 9999999 : 99999) +
              '" step=".01" required value="' +
              x[k] +
              '">') +
          "</div>",
      )
      .join("") +
    '<b class="right" id="a' +
    i +
    '"><span class="narrow">Amount</span>' +
    money(amount(x)) +
    "</b>" +
    btn("more:" + i, "Ellipsis", "", "plain more", "Item options") +
    "</div>"
  );
}
function until() {
  let d = new Date(q.date + "T12:00");
  d.setDate(d.getDate() + Number(q.days));
  return date(d.toLocaleDateString("sv-SE"));
}
function summary() {
  let { sub, off, tax, total } = totals(q);
  $(".summary").innerHTML =
    '<div class="hero"><img src="pipes.svg" alt=""><strong>' +
    (q.invoice ? "Invoice" : "Quotation") +
    " total</strong><b>" +
    money(total) +
    "</b><span>" +
    q.items.length +
    " line item" +
    (q.items.length === 1 ? "" : "s") +
    " · INR</span></div>" +
    '<div class="spread">Subtotal<b>' +
    money(sub) +
    "</b></div>" +
    ["Discount", "GST"]
      .map(
        (v, i) =>
          '<div class="spread">' +
          v +
          (i && q.tax ? " (" + q.tax + "%)" : "") +
          btn(
            "adjust",
            null,
            (i ? q.tax : q.discount)
              ? (i ? "" : "− ") + money(i ? tax : off)
              : "+ Add " + v.toLowerCase().replace("gst", "GST"),
            "plain link",
          ) +
          "</div>",
      )
      .join("") +
    '<hr><div class="spread grand">Grand total<b>' +
    money(total) +
    "</b></div>" +
    (q.invoice
      ? '<div class="spread">Paid' +
        btn("paid", null, money(q.paid * 100), "plain link") +
        '</div><div class="spread">Balance<b>' +
        money(total - Math.round(q.paid * 100)) +
        "</b></div>"
      : "") +
    btn("download", "Download", "Download PDF", "primary wide") +
    btn(
      "share",
      "Share2",
      "Share quotation".replace(
        "quotation",
        q.invoice ? "invoice" : "quotation",
      ),
      "wide",
    );
  $("#expiry").textContent =
    (q.invoice ? "Due " : "Valid until ") + (q.date ? until() : "—");
}
function pop(title, html, submit, label = "Save") {
  modal.className = "";
  modal.innerHTML =
    '<div class="spread"><h2>' +
    esc(title) +
    "</h2>" +
    btn("close", "X", "", "plain", "Close") +
    "</div>" +
    (submit
      ? '<form class="stack">' +
        html +
        '<div class="end row">' +
        btn("close", null, "Cancel", "") +
        '<button class="primary">' +
        label +
        "</button></div></form>"
      : html);
  if (submit)
    modal.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      let data = Object.fromEntries(new FormData(e.target));
      if (submit(data) === false) return;
      if (q.invoice) paidStatus();
      modal.close();
      save();
      render();
    };
  modal.showModal();
}
function confirmAction(title, desc, action, label) {
  pop(title, "<p>" + esc(desc) + "</p>", action, label);
}
function go(to) {
  page = to;
  modal.close();
  render();
  scrollTo(0, 0);
}
function openDoc(d) {
  q = d;
  save();
  go("Editor");
}
function create(mode, original = q) {
  let d = blank(db.next++);
  if (mode !== "new") {
    let { id, number, date } = d;
    d = {
      ...structuredClone(original),
      id,
      number,
      date,
      example: false,
      paid: 0,
      invoice: mode === "convert" || original.invoice,
      status: "Draft",
    };
    if (d.invoice) {
      d.number = number.replace("QT", "INV");
      d.status = "Unpaid";
    }
  }
  db.docs.unshift(d);
  openDoc(d);
}
const num = 'required min="0" max="9999999" step=".01"';
function itemForm(i, cat = false) {
  let list = cat ? db.catalogue : q.items,
    x = list[i] || item("", "Nos", 0, 0);
  pop(
    i == null ? "Add item" : "Edit item",
    field(
      "Description",
      "name",
      x.name,
      "text",
      "",
      'required maxlength="220" pattern=".*\\S.*"',
    ) +
      '<div class="fields">' +
      (cat
        ? ""
        : field(
            "Quantity",
            "qty",
            x.qty,
            "number",
            "",
            'min=".01" max="99999" step=".01" required',
          )) +
      '<label>Unit<select name="unit">' +
      options(units, x.unit) +
      "</select></label>" +
      field("Rate (₹)", "rate", x.rate, "number", "", num) +
      '<label>Category<select name="art">' +
      options(
        ["Pipe", "Fitting", "Valve", "Labour"],
        ["Pipe", "Fitting", "Valve", "Labour"][x.art],
      ) +
      "</select></label></div>" +
      (cat
        ? ""
        : '<small>For fixed charges, choose Job and set quantity to 1.</small><label class="row"><input type="checkbox" style="width:auto;margin:0" name="remember"> Save in catalogue</label>'),
    (v) => {
      let entry = item(
        v.name.trim(),
        v.unit,
        +v.rate,
        ["Pipe", "Fitting", "Valve", "Labour"].indexOf(v.art),
        +(v.qty || 1),
      );
      if (i == null) list.push(entry);
      else list[i] = entry;
      if (v.remember) db.catalogue.push({ ...entry, qty: 1 });
    },
    i == null ? "Add item" : "Save changes",
  );
}
function customerForm(i, from = false) {
  let c = from ? q : db.customers[i] || {};
  pop(
    "Customer details",
    field(
      "Customer name",
      "name",
      c.name,
      "text",
      "",
      'required maxlength="90" pattern=".*\\S.*"',
    ) +
      field("Phone", "phone", c.phone, "tel", "", 'maxlength="30"') +
      field(
        "Site address",
        "address",
        c.address,
        "text",
        "",
        'maxlength="230"',
      ),
    (v) => {
      if (i == null) db.customers.push(v);
      else db.customers[i] = v;
      if (from) Object.assign(q, v);
    },
    "Save customer",
  );
}
function directory() {
  let cat = page === "Catalogue",
    cust = page === "Customers";
  main.innerHTML =
    '<div class="spread title wrap"><div class="row">' +
    btn("resume", "ArrowLeft", "", "plain", "Back to editor") +
    "<h1>" +
    page +
    "</h1></div>" +
    btn(
      cat ? "catAdd" : cust ? "custAdd" : "new",
      "Plus",
      cat ? "Add item" : cust ? "Add customer" : "New quotation",
      "primary",
    ) +
    '</div><section class="card">' +
    field(
      "Search " + page.toLowerCase(),
      "search",
      "",
      "search",
      "Search",
      'placeholder="Search…"',
    ) +
    '<div id="results"></div></section>';
  results();
}
function results() {
  let pick = modal.open,
    cat = pick ? modal.dataset.kind === "browse" : page === "Catalogue",
    cust = pick ? !cat : page === "Customers",
    arr = cat ? db.catalogue : cust ? db.customers : db.docs;
  let target = pick ? modal : main,
    term = target.querySelector("[name=search]").value.toLowerCase();
  target.querySelector("#results").innerHTML =
    arr
      .map((x, i) => {
        if (!cat && !cust && !!x.invoice !== (page === "Invoices")) return "";
        if (
          ![x.name, x.phone, x.address, x.number, x.status, x.unit]
            .join(" ")
            .toLowerCase()
            .includes(term)
        )
          return "";
        let label =
            cat || cust ? x.name : x.number + " · " + (x.name || "Walk-in"),
          info = cat
            ? money(x.rate * 100) + " / " + x.unit
            : cust
              ? [x.phone, x.address].filter(Boolean).join(" · ")
              : date(x.date) +
                " · " +
                money(totals(x).total) +
                " · " +
                x.status +
                (x.example ? " · Sample" : "");
        return (
          '<div class="spread list"><div class="row">' +
          (cat ? art(x.art) : "") +
          "<div><b>" +
          esc(label) +
          "</b><small>" +
          esc(info) +
          '</small></div></div><div class="row">' +
          (pick
            ? btn("pickOne:" + i, "Plus", cat ? "Add" : "Select", "plain link")
            : btn(
                "open:" + i,
                cat || cust ? "Pencil" : "FileText",
                cat || cust ? "Edit" : "Open",
                "plain link",
              ) +
              (cust
                ? btn("for:" + i, "Plus", "Quote", "plain")
                : cat
                  ? ""
                  : btn("clone:" + i, "Copy", "", "plain", "Duplicate")) +
              btn("remove:" + i, "Trash2", "", "plain danger", "Delete")) +
          "</div></div>"
        );
      })
      .join("") ||
    '<div class="empty">No matching ' +
      (cat ? "items" : cust ? "customers" : "documents") +
      "</div>";
}
function valid() {
  if (!q.items.length) {
    toast("Add a line item first");
    return false;
  }
  for (const input of main.querySelectorAll("input"))
    if (!input.reportValidity()) return false;
  let { sub, off, total } = totals(q);
  if (
    off > sub ||
    Math.round(q.paid * 100) > total ||
    !Number.isSafeInteger(total)
  ) {
    toast("Check discount, payment and total amounts");
    return false;
  }
  return true;
}
document.addEventListener("input", (e) => {
  let t = e.target,
    k = t.name;
  if (k === "search") return results();
  if (!main.contains(t) || !k) return;
  let i = t.dataset.i;
  if (i != null) {
    let x = q.items[i];
    x[k] = k === "unit" ? t.value : +t.value;
    $("#a" + i).innerHTML =
      '<span class="narrow">Amount</span>' + money(amount(x));
  } else q[k] = k === "days" ? +t.value : t.value;
  if (q.invoice) paidStatus();
  summary();
  save();
});
function paidStatus() {
  q.status =
    q.paid === 0
      ? "Unpaid"
      : Math.round(q.paid * 100) === totals(q).total
        ? "Paid"
        : "Part paid";
  let b = $("[data-act=status]");
  if (b) b.innerHTML = q.status + icon("ChevronDown");
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  let [a, n] = b.dataset.act.split(":"),
    i = Number(n),
    x = q.items[i];
  if (["Customers", "Catalogue", "Invoices"].includes(a)) return go(a);
  if (["convert", "preview", "download", "share"].includes(a) && !valid())
    return;
  switch (a) {
    case "Quotations":
      return go(a);
    case "close":
      return modal.close();
    case "new":
    case "convert":
    case "duplicate":
      return create(a);
    case "add":
      return itemForm();
    case "edit":
      return itemForm(i);
    case "catAdd":
      return itemForm(undefined, true);
    case "custAdd":
      return customerForm();
    case "remember":
      return customerForm(undefined, true);
    case "more":
      return pop(
        "Item options",
        '<div class="stack">' +
          btn("edit:" + i, "Pencil", "Edit item", "") +
          btn("copy:" + i, "Copy", "Duplicate item", "") +
          btn("delete:" + i, "Trash2", "Remove item", "danger") +
          "</div>",
      );
    case "copy":
      q.items.splice(i + 1, 0, { ...x });
      break;
    case "delete":
      q.items.splice(i, 1);
      break;
    case "status":
      if (!q.invoice)
        return pop(
          "Quotation status",
          '<select name="status">' +
            options(["Draft", "Sent", "Accepted", "Declined"], q.status) +
            "</select>",
          (v) => {
            q.status = v.status;
          },
        );
    case "paid":
      return pop(
        "Record payment",
        field(
          "Total received to date (₹)",
          "paid",
          q.paid,
          "number",
          "",
          'min="0" step=".01" required max="' + totals(q).total / 100 + '"',
        ),
        (v) => {
          q.paid = +v.paid;
          paidStatus();
        },
      );
    case "adjust":
      return pop(
        "Discount & GST",
        field(
          "Discount amount (₹)",
          "discount",
          q.discount,
          "number",
          "",
          'min="0" step=".01" required max="' + totals(q).sub / 100 + '"',
        ) +
          field(
            "GST (%)",
            "tax",
            q.tax,
            "number",
            "",
            'min="0" max="100" step=".01" required',
          ) +
          "<small>GST applies after the discount. Set either field to 0 to remove it.</small>",
        (v) => {
          q.tax = +v.tax;
          q.discount = +v.discount;
          if (q.invoice) paidStatus();
        },
      );
    case "browse":
    case "pick":
      modal.dataset.kind = a;
      pop(
        a === "browse" ? "Item catalogue" : "Customers",
        field("", "search", "", "search", "Search", 'placeholder="Search…"') +
          '<div id="results"></div>' +
          (a === "pick"
            ? btn("remember", "Save", "Save current customer", "link")
            : ""),
      );
      return results();
    case "pickOne":
      if (modal.dataset.kind === "browse") q.items.push({ ...db.catalogue[i] });
      else Object.assign(q, db.customers[i]);
      break;
    case "resume":
      return openDoc(q);
    case "open":
      return page === "Catalogue"
        ? itemForm(i, true)
        : page === "Customers"
          ? customerForm(i)
          : openDoc(db.docs[i]);
    case "for":
      create("new");
      Object.assign(q, db.customers[i]);
      break;
    case "clone":
      return create("duplicate", db.docs[i]);
    case "remove":
      return confirmAction(
        "Delete entry?",
        "This removes the selected entry from this device.",
        () => {
          let arr =
            page === "Customers"
              ? db.customers
              : page === "Catalogue"
                ? db.catalogue
                : db.docs;
          arr.splice(i, 1);
          if (!db.docs.length) db.docs.push(blank(db.next++));
          if (!db.docs.includes(q)) q = db.docs[0];
        },
        "Delete",
      );
    case "settings":
      return settings();
    case "backup":
      return download(
        new Blob([JSON.stringify(db)], { type: "application/json" }),
        "USEN-" + today() + ".json",
      );
    case "preview":
    case "download":
    case "share":
      return output(a);
  }
  if (q.invoice) paidStatus();
  modal.close();
  render();
});
function settings() {
  let c = db.business;
  pop(
    "Business settings",
    field(
      "Business name",
      "name",
      c.name,
      "text",
      "",
      'required maxlength="65"',
    ) +
      field("Phone", "phone", c.phone, "text", "", 'maxlength="60"') +
      field("Address", "address", c.address, "text", "", 'maxlength="200"') +
      '<hr><small>Records are stored in this browser. Export regularly before clearing browser data or moving devices.</small><div class="row wrap">' +
      btn("backup", "Download", "Export backup", "") +
      '<label class="btn">' +
      icon("Upload") +
      'Restore<input hidden style="display:none" type="file" accept=".json" id="restore"></label></div>',
    (v) => {
      db.business = v;
    },
  );
  $("#restore").onchange = async (e) => {
    try {
      let file = e.target.files[0];
      if (!file) return;
      let data = JSON.parse(await file.text());
      checkBackup(data);
      confirmAction(
        "Replace local data?",
        "Restore " +
          data.docs.length +
          " documents and replace all current records?",
        () => {
          db = data;
          q = db.docs.find((x) => x.id === db.current) || db.docs[0];
          page = "Editor";
        },
        "Restore",
      );
    } catch {
      pop("Cannot restore", "<p>Choose a valid USEN backup file.</p>");
    }
  };
}
function checkBackup(d) {
  const assert = (ok) => {
      if (!ok) throw Error("Invalid backup");
    },
    str = (x, keys) => assert(keys.every((k) => typeof x[k] === "string")),
    num = (x) => Number.isFinite(x) && x >= 0;
  const check = (x) => {
    str(x, ["name"]);
    assert(
      units.includes(x.unit) &&
        num(x.qty) &&
        num(x.rate) &&
        [0, 1, 2, 3].includes(x.art),
    );
  };
  assert(d.docs.length && Number.isSafeInteger(d.next));
  str(d.business, ["name", "phone", "address"]);
  d.catalogue.forEach(check);
  d.customers.forEach((x) => {
    str(x, ["name", "phone", "address"]);
    assert(
      Object.keys(x).every((k) => ["name", "phone", "address"].includes(k)),
    );
  });
  d.docs.forEach((x) => {
    str(x, [
      "id",
      "number",
      "name",
      "phone",
      "address",
      "notes",
      "date",
      "status",
    ]);
    assert([x.days, x.paid, x.tax, x.discount].every(num));
    x.items.forEach(check);
  });
}
function download(blob, name) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
render();
// Use the same A4 pages for preview, download and the native share sheet.
async function pages() {
  await Promise.all([
    document.fonts.load("400 16px Tamil"),
    document.fonts.load("600 16px Inter"),
  ]).catch(() => {});
  let canvases = [],
    ctx,
    y;
  const ink = "#152746",
    blue = "#155bdf",
    gray = "#536780",
    business = db.business;
  function block(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function font(size = 15, weight = 450) {
    ctx.font = weight + " " + size + "px Inter, Tamil, sans-serif";
  }
  function text(
    t,
    x,
    y,
    size = 15,
    weight = 450,
    color = ink,
    align = "left",
    width = 710,
  ) {
    font(size, weight);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(t, x, y, width);
  }
  function wrap(t, w, size = 15) {
    font(size);
    let result = [];
    for (let paragraph of t.split("\n")) {
      let line = "";
      for (let word of paragraph.split(/\s+/)) {
        if (ctx.measureText(line + " " + word).width > w && line) {
          result.push(line);
          line = "";
        }
        if (ctx.measureText(word).width > w) {
          for (let ch of word) {
            if (ctx.measureText(line + ch).width > w) {
              result.push(line);
              line = "";
            }
            line += ch;
          }
        } else line += (line ? " " : "") + word;
      }
      result.push(line);
    }
    return result;
  }
  function start(table = false) {
    let c = document.createElement("canvas");
    c.width = 1600;
    c.height = 2263;
    canvases.push(c);
    ctx = c.getContext("2d");
    ctx.scale(2, 2);
    block(0, 0, 800, 1132, "white");
    block(0, 0, 800, 9, blue);
    text(business.name, 46, 70, 25, 760, blue, "left", 467);
    text(q.invoice ? "INVOICE" : "QUOTATION", 754, 70, 24, 720, ink, "right");
    text("#" + q.number, 754, 99, 16, 620, gray, "right");
    y = 98;
    for (let line of wrap(business.address, 465, 13)) {
      text(line, 46, y, 13, 450, gray);
      y += 20;
    }
    text(business.phone, 46, y, 14, 550);
    y += 26;
    block(46, y, 708, 1, "#dce5f2");
    y += 32;
    if (canvases.length === 1) {
      text(q.invoice ? "BILL TO" : "PREPARED FOR", 46, y, 12, 700, blue);
      text("Issued", 505, y, 14, 450, gray);
      text(date(q.date), 754, y, 14, 600, ink, "right");
      text(q.invoice ? "Due date" : "Valid until", 505, y + 26, 14, 450, gray);
      text(until(), 754, y + 26, 14, 600, ink, "right");
      y += 27;
      for (let line of wrap(q.name || "Walk-in customer", 405, 18)) {
        text(line, 46, y, 18, 650, ink, "left", 430);
        y += 24;
      }
      for (let line of wrap(
        [q.address, q.phone].filter(Boolean).join("\n"),
        415,
        14,
      )) {
        text(line, 46, y, 14, 450, gray);
        y += 21;
      }
      y += 14;
    }
    if (table) {
      block(46, y, 708, 40, blue);
      ["#", "Description", "Qty", "Unit", "Rate", "Amount"].forEach((s, i) =>
        text(
          s,
          [58, 95, 440, 458, 602, 741][i],
          y + 25,
          14,
          600,
          "white",
          [2, 4, 5].includes(i) ? "right" : "left",
        ),
      );
      y += 40;
    }
  }
  start(true);
  q.items.forEach((x, i) => {
    let lines = wrap(x.name, 268),
      h = 26 + lines.length * 22;
    if (y + h > 1040) start(true);
    if (i % 2) block(46, y, 708, h, "#f5f8fd");
    text(i + 1, 58, y + 29, 14, 500, gray);
    lines.forEach((s, j) =>
      text(s, 95, y + 29 + j * 22, 15, 500, ink, "left", 272),
    );
    text(x.qty, 440, y + 29, 14, 450, ink, "right", 68);
    text(x.unit, 458, y + 29, 14, 450, gray);
    text(money(x.rate * 100), 602, y + 29, 14, 450, ink, "right", 100);
    text(money(amount(x)), 741, y + 29, 14, 630, ink, "right", 129);
    y += h;
    block(46, y, 708, 1, "#dce5f2");
  });
  let { sub, off, tax, total } = totals(q),
    rows = [["Subtotal", sub]];
  if (off) rows.push(["Discount", -off]);
  if (q.tax) rows.push(["GST (" + q.tax + "%)", tax]);
  rows.push(["Grand total", total, true]);
  if (q.invoice)
    rows.push(
      ["Payment received", Math.round(q.paid * 100)],
      ["Balance due", total - Math.round(q.paid * 100), true],
    );
  if (y + rows.length * 41 + 28 > 1040) start();
  y += 20;
  for (let [label, p, strong] of rows) {
    if (strong) block(392, y, 362, 40, "#eaf2ff");
    text(label, 405, y + 26, 15, strong ? 700 : 500, strong ? blue : gray);
    text(
      money(p),
      741,
      y + 26,
      strong ? 18 : 15,
      650,
      strong ? blue : ink,
      "right",
      182,
    );
    y += 41;
  }
  if (q.notes.trim()) {
    if (y > 948) start();
    y += 34;
    text("NOTES & TERMS", 46, y, 13, 700, blue);
    y += 27;
    for (let line of wrap(q.notes, 695)) {
      if (y > 1040) start();
      text(line, 46, y);
      y += 23;
    }
  }
  canvases.forEach((c, i) => {
    ctx = c.getContext("2d");
    block(46, 1062, 708, 1, "#dce5f2");
    text(
      "Thank you for choosing " + business.name + ".",
      46,
      1093,
      13,
      500,
      gray,
      "left",
      538,
    );
    text(
      "Page " + (i + 1) + " of " + canvases.length,
      754,
      1093,
      13,
      500,
      gray,
      "right",
    );
  });
  return canvases;
}
async function output(a) {
  try {
    let sheets = await pages();
    if (a === "preview") {
      modal.className = "preview";
      modal.innerHTML =
        '<div class="spread sticky"><h2>' +
        esc(q.number) +
        '</h2><div class="row">' +
        btn("download", "Download", "Download PDF", "primary") +
        btn("close", "X", "", "plain", "Close") +
        "</div></div>";
      modal.append(...sheets);
      modal.showModal();
      modal.scrollTop = 0;
      return;
    }
    const pdf = new window.jspdf.jsPDF();
    sheets.forEach((c, i) => {
      if (i) pdf.addPage();
      pdf.addImage(c.toDataURL("image/jpeg", 0.94), "JPEG", 0, 0, 210, 297);
    });
    let name = q.number + "_" + q.date + ".pdf",
      blob = pdf.output("blob");
    if (a === "share") {
      let files = [new File([blob], name, { type: "application/pdf" })];
      if (navigator.canShare?.({ files })) {
        try {
          await navigator.share({ files, title: name });
          return;
        } catch (e) {
          if (e.name === "AbortError") return;
        }
      }
      toast("PDF downloaded. Attach it in WhatsApp or email.");
    }
    download(blob, name);
  } catch (err) {
    console.error(err);
    pop(
      "PDF unavailable",
      "<p>Reload the page and try again. For large quotes, split the items across two documents.</p>",
    );
  }
}
