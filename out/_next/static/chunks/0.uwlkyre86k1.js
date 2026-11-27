(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17754,t=>{"use strict";var e=t.i(43476),i=t.i(71645),a=t.i(18566),o=t.i(7233),d=t.i(55436),s=t.i(86536),n=t.i(40160),l=t.i(14764),r=t.i(78583),c=t.i(69638),p=t.i(3116),x=t.i(63209),g=t.i(37727),h=t.i(84614),b=t.i(16715),m=t.i(40539),f=t.i(87130),v=t.i(21849),u=t.i(50627),y=t.i(78894),j=t.i(88699),w=t.i(27612),k=t.i(22016),z=t.i(84949);let C="https://vendorbackend.pkrestates.com/api",S=()=>new Date,$=t=>t?String(t).split("T")[0]:"—";function T(t){return(t.payments||[]).reduce((t,e)=>t+(parseFloat(e.amount)||0),0)}function D(t){return t.due_date&&new Date(t.due_date)<S()&&"paid"!==t.status&&(parseFloat(t.total_amount)||0)-T(t)>0}let I=t=>`₹${(parseFloat(t)||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`;function B(t){let e=T(t),i=(parseFloat(t.total_amount)||0)-e,a=t.items||[];return`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<title>Invoice ${t.invoice_number}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#333;background:#fff;padding:32px 40px;}
.logo-circle{width:44px;height:44px;background:#e53e3e;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;font-weight:900;margin-bottom:4px;}
.company-name{font-size:16px;font-weight:700;color:#111;margin-bottom:2px;}
.company-addr{font-size:11px;color:#555;line-height:1.5;}
.header-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;}
.invoice-title{font-size:32px;font-weight:300;color:#111;letter-spacing:0.05em;}
.meta-table{width:100%;border-collapse:collapse;margin-bottom:20px;border:1px solid #ddd;}
.meta-table td{padding:5px 10px;font-size:11px;border:1px solid #ddd;}
.meta-table td:first-child{color:#555;width:110px;}
.meta-table td.label-col{background:#f7f7f7;font-weight:600;color:#333;}
.bill-to-bar{background:#f0f0f0;padding:5px 10px;font-size:11px;font-weight:700;color:#333;margin-bottom:6px;border:1px solid #ddd;border-bottom:none;}
.bill-to-content{padding:8px 10px;border:1px solid #ddd;border-top:none;margin-bottom:16px;}
.bill-to-content .name{font-size:13px;font-weight:700;margin-bottom:3px;}
.bill-to-content .addr{font-size:11px;color:#555;line-height:1.6;}
.subject-label{font-size:11px;color:#555;margin-bottom:2px;}
.subject-value{font-size:12px;margin-bottom:14px;}
.items-table{width:100%;border-collapse:collapse;margin-bottom:0;}
.items-table th{background:#f0f0f0;border:1px solid #ddd;padding:7px 8px;font-size:11px;font-weight:700;text-align:left;}
.items-table th.center{text-align:center;}
.items-table th.right{text-align:right;}
.items-table td{border:1px solid #ddd;padding:6px 8px;font-size:11px;vertical-align:top;}
.items-table td.center{text-align:center;}
.items-table td.right{text-align:right;}
.item-name{font-weight:700;margin-bottom:2px;}
.item-desc{color:#777;font-size:10px;}
.bottom-section{display:flex;margin-top:0;border:1px solid #ddd;border-top:none;}
.notes-col{flex:1;padding:12px;border-right:1px solid #ddd;}
.notes-col .notes-label{font-size:11px;font-weight:700;margin-bottom:6px;}
.notes-col .notes-text{font-size:11px;color:#555;}
.payment-options{padding:12px;min-width:180px;}
.payment-label{font-size:11px;font-weight:700;margin-bottom:6px;}
.totals-col{padding:10px 14px;min-width:240px;border-left:1px solid #ddd;}
.t-row{display:flex;justify-content:space-between;padding:3px 0;font-size:11px;}
.t-row.total-row{font-weight:700;font-size:13px;border-top:1px solid #ddd;margin-top:4px;padding-top:6px;}
.balance-due{display:flex;justify-content:space-between;padding:4px 0;font-size:11px;color:#e53e3e;}
.terms-footer{margin-top:40px;padding-top:12px;border-top:1px solid #ddd;}
.terms-label{font-size:11px;font-weight:700;margin-bottom:4px;}
.terms-text{font-size:10px;color:#777;line-height:1.5;}
.dl-btn{position:fixed;top:16px;right:16px;background:#e53e3e;color:#fff;border:none;padding:10px 22px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;z-index:9999;box-shadow:0 2px 8px rgba(229,62,62,0.4);}
@media print{.dl-btn{display:none;}}
</style></head>
<body>
<button class="dl-btn" onclick="downloadPDF()">⬇ Download PDF</button>
<div id="invoice-content">
<div class="header-row">
  <div>
    <div class="logo-circle">Z</div>
    <div class="company-name">${t.company_name||"Your Company"}</div>
    <div class="company-addr">${t.company_address||"3317 Buddy Shoals, Lake Colt,<br>Oklahoma 2505"}</div>
  </div>
  <div class="invoice-title">INVOICE</div>
</div>

<table class="meta-table">
  <tr><td class="label-col">Invoice#</td><td>: ${t.invoice_number}</td><td class="label-col">Project Name</td><td>: ${t.project_name||"—"}</td></tr>
  <tr><td class="label-col">Invoice Date</td><td>: ${$(t.invoice_date)}</td><td></td><td></td></tr>
  <tr><td class="label-col">Terms</td><td>: ${t.terms||"Due On Receipt"}</td><td></td><td></td></tr>
  <tr><td class="label-col">Due Date</td><td>: ${$(t.due_date)}</td><td></td><td></td></tr>
  <tr><td class="label-col">P.O.#</td><td>: ${t.po_number||"—"}</td><td></td><td></td></tr>
</table>

<div class="bill-to-bar">Bill To</div>
<div class="bill-to-content">
  <div class="name">${t.customer?.name||"—"}</div>
  <div class="addr">${t.customer?.address||t.customer?.mobile||""}</div>
</div>

<div class="subject-label">Subject :</div>
<div class="subject-value">Description</div>

<table class="items-table">
  <thead>
    <tr>
      <th style="width:28px">#</th>
      <th>Item &amp; Description</th>
      <th class="center" style="width:60px">Qty</th>
      <th class="right" style="width:70px">Rate</th>
      <th class="right" style="width:80px">Amount</th>
    </tr>
  </thead>
  <tbody>
    ${a.map((t,e)=>`
    <tr>
      <td class="center">${e+1}</td>
      <td><div class="item-name">${t.product_name}</div><div class="item-desc">${t.description||""}</div></td>
      <td class="center">${t.quantity}<br><span style="font-size:10px;color:#777">Nos</span></td>
      <td class="right">${parseFloat(t.price).toFixed(2)}</td>
      <td class="right">${parseFloat(t.amount).toFixed(2)}</td>
    </tr>`).join("")}
  </tbody>
</table>

<div class="bottom-section">
  <div class="notes-col">
    <div class="notes-label">Notes</div>
    <div class="notes-text">${t.notes||"Thanks for your business."}</div>
    <div style="margin-top:14px" class="payment-label">Payment Options</div>
    <div style="margin-top:4px;font-size:10px;color:#777">Bank Transfer / UPI / Cash</div>
  </div>
  <div class="totals-col">
    <div class="t-row"><span>Sub Total</span><span>${parseFloat(t.subtotal||0).toFixed(2)}</span></div>
    <div class="t-row"><span>Discount</span><span>${parseFloat(t.discount_amount||0).toFixed(2)}</span></div>
    <div class="t-row total-row"><span>Total</span><span>${parseFloat(t.total_amount||0).toFixed(2)}</span></div>
    ${e>0?`<div class="balance-due"><span>Payment Made</span><span>(-)${e.toFixed(2)}</span></div>`:""}
    <div class="t-row" style="font-weight:700;color:#e53e3e;font-size:12px;border-top:1px solid #ddd;padding-top:5px;margin-top:4px">
      <span>Balance Due</span><span>${i.toFixed(2)}</span>
    </div>
  </div>
</div>

<div class="terms-footer">
  <div class="terms-label">Terms &amp; Conditions</div>
  <div class="terms-text">${t.terms_conditions||"Your company's Terms and Conditions will be displayed here. You can add it in the Invoice Preferences page under Settings."}</div>
</div>
</div>

<script>
async function downloadPDF() {
  const btn = document.querySelector('.dl-btn');
  btn.textContent = '⏳ Generating...';
  btn.disabled = true;
  try {
    const el = document.getElementById('invoice-content');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = (canvas.height * pdfW) / canvas.width;
    const pageH = pdf.internal.pageSize.getHeight();
    let yOffset = 0;
    while (yOffset < pdfH) {
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, -yOffset, pdfW, pdfH);
      yOffset += pageH;
    }
    pdf.save('Invoice_${t.invoice_number}_Classic.pdf');
    btn.textContent = '✓ Downloaded!';
    setTimeout(()=>{ btn.textContent='⬇ Download PDF'; btn.disabled=false; }, 2000);
  } catch(e) {
    btn.textContent = '✗ Error - Retry';
    btn.disabled = false;
    console.error(e);
  }
}
</script>
</body></html>`}function R(t){let e=T(t),i=(parseFloat(t.total_amount)||0)-e,a=t.items||[],o=t.gst_rate||5;return`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<title>Invoice ${t.invoice_number}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#222;background:#f0f0f0;padding:30px;}
.page{background:#fff;max-width:680px;margin:0 auto;padding:32px 36px;box-shadow:0 2px 16px rgba(0,0,0,0.1);}
.top-bar{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;}
.company-name{font-size:18px;font-weight:700;color:#111;margin-bottom:4px;}
.company-addr{font-size:11px;color:#555;line-height:1.6;}
.logo-hex{display:flex;gap:3px;align-items:center;}
.hex{width:22px;height:22px;background:linear-gradient(135deg,#4a90d9,#2c6fad);clip-path:polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%);}
.hex2{background:linear-gradient(135deg,#e07b54,#c0553a);}
.invoice-title-right{text-align:right;}
.invoice-title-right h1{font-size:30px;font-weight:700;color:#2c6fad;letter-spacing:0.06em;}
.meta-table{width:100%;border-collapse:collapse;margin-bottom:18px;}
.meta-table td{padding:4px 6px;font-size:11px;}
.meta-table td:first-child{color:#555;width:100px;}
.meta-table td:nth-child(2){font-weight:600;color:#111;}
.bill-section{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid #ddd;margin-bottom:18px;}
.bill-col{padding:10px 14px;}
.bill-col:first-child{border-right:1px solid #ddd;}
.bill-col-label{font-size:11px;font-weight:700;color:#333;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.04em;}
.bill-col .name{font-size:13px;font-weight:700;color:#111;margin-bottom:3px;}
.bill-col .detail{font-size:11px;color:#555;line-height:1.6;}
.items-table{width:100%;border-collapse:collapse;margin-bottom:0;}
.items-table thead tr{background:#1a3a5c;}
.items-table th{color:#fff;padding:9px 10px;font-size:11px;font-weight:700;text-align:left;}
.items-table th.center{text-align:center;}
.items-table th.right{text-align:right;}
.items-table tbody tr{border-bottom:1px solid #eee;}
.items-table tbody tr:last-child{border-bottom:2px solid #ddd;}
.items-table td{padding:8px 10px;font-size:11px;vertical-align:top;}
.items-table td.center{text-align:center;}
.items-table td.right{text-align:right;}
.item-name{font-weight:700;color:#111;margin-bottom:2px;}
.item-sub{font-size:10px;color:#888;}
.bottom-wrap{display:flex;justify-content:flex-end;}
.totals-box{min-width:260px;}
.t-row{display:flex;justify-content:space-between;padding:5px 10px;font-size:11px;}
.t-row.tax{background:#f7f7f7;}
.t-row.total-row{background:#1a3a5c;color:#fff;font-weight:700;font-size:13px;}
.t-row.balance-row{background:#2c6fad;color:#fff;font-weight:700;font-size:13px;}
.footer-section{margin-top:18px;font-size:11px;}
.thanks{margin-bottom:8px;color:#333;}
.terms-label{font-weight:700;color:#333;margin-bottom:4px;}
.terms-text{color:#777;font-size:10px;line-height:1.5;}
.dl-btn{position:fixed;top:16px;right:16px;background:#1a3a5c;color:#fff;border:none;padding:10px 22px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;z-index:9999;box-shadow:0 2px 8px rgba(26,58,92,0.4);}
@media print{.dl-btn{display:none;}}
</style></head>
<body>
<button class="dl-btn" onclick="downloadPDF()">⬇ Download PDF</button>
<div class="page" id="invoice-content">
  <div class="top-bar">
    <div>
      <div class="company-name">${t.company_name||"Zylker Electronics Hub"}</div>
      <div class="company-addr">14B, Northern Street<br>Greater South Avenue<br>New York New York 10001<br>U.S.A</div>
    </div>
    <div>
      <div style="display:flex;justify-content:flex-end;margin-bottom:8px;">
        <div class="logo-hex"><div class="hex"></div><div class="hex" style="margin-top:10px"></div><div class="hex hex2" style="margin-top:0"></div></div>
      </div>
      <div class="invoice-title-right"><h1>INVOICE</h1></div>
    </div>
  </div>

  <table class="meta-table">
    <tr><td>Invoice#</td><td>: ${t.invoice_number}</td></tr>
    <tr><td>Invoice Date</td><td>: ${$(t.invoice_date)}</td></tr>
    <tr><td>Terms</td><td>: ${t.terms||"Due on Receipt"}</td></tr>
    <tr><td>Due Date</td><td>: ${$(t.due_date)}</td></tr>
  </table>

  <div class="bill-section">
    <div class="bill-col">
      <div class="bill-col-label">Bill To</div>
      <div class="name">${t.customer?.name||"—"}</div>
      <div class="detail">${t.customer?.address||""}<br>${t.customer?.mobile||""}<br>${t.customer?.email||""}</div>
    </div>
    <div class="bill-col">
      <div class="bill-col-label">Ship To</div>
      <div class="detail">${t.ship_to||t.customer?.address||"Same as billing address"}</div>
    </div>
  </div>

  <table class="items-table">
    <thead>
      <tr>
        <th style="width:30px">#</th>
        <th>Item &amp; Description</th>
        <th class="center" style="width:60px">Qty</th>
        <th class="right" style="width:75px">Rate</th>
        <th class="right" style="width:85px">Amount</th>
      </tr>
    </thead>
    <tbody>
      ${a.map((t,e)=>`
      <tr>
        <td>${e+1}</td>
        <td><div class="item-name">${t.product_name}</div><div class="item-sub">${t.description||""}</div></td>
        <td class="center">${t.quantity}<br><span style="font-size:10px;color:#888">Piece</span></td>
        <td class="right">${parseFloat(t.price).toFixed(2)}</td>
        <td class="right">${parseFloat(t.amount).toFixed(2)}</td>
      </tr>`).join("")}
    </tbody>
  </table>

  <div class="bottom-wrap">
    <div class="totals-box">
      <div class="t-row"><span>Sub Total</span><span>${I(t.subtotal||0)}</span></div>
      <div class="t-row tax"><span>Tax Rate</span><span>${o}%</span></div>
      <div class="t-row total-row"><span>Total</span><span>${I(t.total_amount||0)}</span></div>
      <div class="t-row balance-row"><span>Balance Due</span><span>${I(i)}</span></div>
    </div>
  </div>

  <div class="footer-section">
    <div class="thanks">${t.notes||"Thanks for your business."}</div>
    <div class="terms-label">Terms &amp; Conditions</div>
    <div class="terms-text">${t.terms_conditions||"Full payment is due upon receipt of this invoice. Late payments may incur additional charges or interest as per the applicable laws."}</div>
  </div>
</div>

<script>
async function downloadPDF() {
  const btn = document.querySelector('.dl-btn');
  btn.textContent = '⏳ Generating...';
  btn.disabled = true;
  try {
    const el = document.getElementById('invoice-content');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = (canvas.height * pdfW) / canvas.width;
    const pageH = pdf.internal.pageSize.getHeight();
    let yOffset = 0;
    while (yOffset < pdfH) {
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, -yOffset, pdfW, pdfH);
      yOffset += pageH;
    }
    pdf.save('Invoice_${t.invoice_number}_Corporate.pdf');
    btn.textContent = '✓ Downloaded!';
    setTimeout(()=>{ btn.textContent='⬇ Download PDF'; btn.disabled=false; }, 2000);
  } catch(e) { btn.textContent='✗ Error - Retry'; btn.disabled=false; }
}
</script>
</body></html>`}function F(t){let e=T(t),i=(parseFloat(t.total_amount)||0)-e,a=t.items||[];return`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<title>Invoice ${t.invoice_number}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#222;background:#fff;padding:36px 44px;}
.top-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;}
.logo-z{width:46px;height:46px;background:#111;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;font-weight:900;}
.right-header{text-align:right;}
.right-header h1{font-size:34px;font-weight:900;letter-spacing:0.04em;color:#111;}
.right-header .inv-num{font-size:13px;color:#555;margin-top:2px;}
.right-header .balance-label{font-size:11px;color:#555;margin-top:8px;}
.right-header .balance-amount{font-size:20px;font-weight:700;color:#111;}
.meta-billing-row{display:flex;justify-content:space-between;margin-bottom:22px;margin-top:18px;}
.bill-to-block .label{font-size:11px;color:#555;margin-bottom:4px;}
.bill-to-block .name{font-size:13px;font-weight:700;color:#111;margin-bottom:3px;}
.bill-to-block .addr{font-size:11px;color:#555;line-height:1.7;}
.meta-right{text-align:right;}
.meta-right table{margin-left:auto;}
.meta-right table td{padding:3px 4px;font-size:11px;}
.meta-right table td:first-child{color:#555;padding-right:12px;}
.meta-right table td:last-child{font-weight:500;color:#111;}
.place-supply{font-size:11px;color:#555;margin-bottom:16px;}
.items-table{width:100%;border-collapse:collapse;margin-bottom:24px;}
.items-table thead tr{background:#111;}
.items-table th{color:#fff;padding:9px 10px;font-size:11px;font-weight:700;text-align:left;}
.items-table th.center{text-align:center;}
.items-table th.right{text-align:right;}
.items-table tbody tr{border-bottom:1px solid #eee;}
.items-table td{padding:9px 10px;font-size:11px;vertical-align:top;}
.items-table td.center{text-align:center;}
.items-table td.right{text-align:right;}
.item-name{font-weight:700;color:#111;margin-bottom:2px;}
.item-sub{font-size:10px;color:#999;}
.totals-right{display:flex;justify-content:flex-end;margin-bottom:24px;}
.totals-box{min-width:260px;text-align:right;}
.t-row{display:flex;justify-content:space-between;padding:4px 0;font-size:11px;color:#555;}
.t-row.sub{font-weight:500;color:#333;}
.t-row.total{font-weight:700;font-size:13px;color:#111;border-top:1px solid #ddd;padding-top:6px;margin-top:4px;}
.t-row.balance{background:#111;color:#fff;font-weight:700;font-size:13px;padding:8px 10px;margin-top:4px;}
.bottom-row{display:grid;grid-template-columns:1fr 1fr;gap:24px;border-top:1px solid #ddd;padding-top:16px;}
.bottom-label{font-size:12px;font-weight:700;color:#111;margin-bottom:5px;}
.bottom-text{font-size:11px;color:#555;line-height:1.6;}
.payment-method{display:flex;gap:8px;margin-top:6px;align-items:center;}
.pay-chip{border:1px solid #ddd;border-radius:3px;padding:3px 10px;font-size:10px;background:#f7f7f7;color:#555;}
.terms-section{margin-top:16px;border-top:1px solid #ddd;padding-top:12px;}
.dl-btn{position:fixed;top:16px;right:16px;background:#111;color:#fff;border:none;padding:10px 22px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;z-index:9999;box-shadow:0 2px 8px rgba(0,0,0,0.3);}
@media print{.dl-btn{display:none;}}
</style></head>
<body>
<button class="dl-btn" onclick="downloadPDF()">⬇ Download PDF</button>
<div id="invoice-content">
<div class="top-row">
  <div>
    <div class="logo-z">Z</div>
    <div style="margin-top:6px;font-size:14px;font-weight:700;color:#111;">${t.company_name||"Zylker"}</div>
    <div style="font-size:11px;color:#777;line-height:1.5;margin-top:2px;">${t.company_address||"3317 Buddy Shoals, Lake Colt,<br>Oklahoma 2505"}</div>
  </div>
  <div class="right-header">
    <h1>INVOICE</h1>
    <div class="inv-num">Invoice# ${t.invoice_number}</div>
    <div class="balance-label">Balance Due</div>
    <div class="balance-amount">${I(i)}</div>
  </div>
</div>

<div class="meta-billing-row">
  <div class="bill-to-block">
    <div class="label">Bill To</div>
    <div class="name">${t.customer?.name||"—"}</div>
    <div class="addr">${t.customer?.address||""}<br>${t.customer?.mobile||""}<br>${t.customer?.email||""}</div>
  </div>
  <div class="meta-right">
    <table>
      <tr><td>Invoice Date :</td><td>${$(t.invoice_date)}</td></tr>
      <tr><td>Terms :</td><td>${t.terms||"Due On Receipt"}</td></tr>
      <tr><td>Due Date :</td><td>${$(t.due_date)}</td></tr>
      <tr><td>P.O.# :</td><td>${t.po_number||"321014"}</td></tr>
      <tr><td>Project Name :</td><td>${t.project_name||"Design project"}</td></tr>
    </table>
  </div>
</div>

<div class="place-supply">Place Of Supply: ${t.place_of_supply||"New Jersey"}</div>

<table class="items-table">
  <thead>
    <tr>
      <th style="width:28px">#</th>
      <th>Item &amp; Description</th>
      <th class="center" style="width:60px">Qty</th>
      <th class="right" style="width:75px">Rate</th>
      <th class="right" style="width:75px">Discount</th>
      <th class="right" style="width:85px">Amount</th>
    </tr>
  </thead>
  <tbody>
    ${a.map((t,e)=>`
    <tr>
      <td>${e+1}</td>
      <td><div class="item-name">${t.product_name}</div><div class="item-sub">${t.description||""}</div></td>
      <td class="center">${parseFloat(t.quantity).toFixed(2)}</td>
      <td class="right">${parseFloat(t.price).toFixed(2)}</td>
      <td class="right">${parseFloat(t.discount||0).toFixed(2)}</td>
      <td class="right">${parseFloat(t.amount).toFixed(2)}</td>
    </tr>`).join("")}
  </tbody>
</table>

<div class="totals-right">
  <div class="totals-box">
    <div class="t-row sub"><span>Sub Total</span><span>${parseFloat(t.subtotal||0).toFixed(2)}</span></div>
    ${parseFloat(t.discount_amount||0)>0?`<div class="t-row"><span>Discount</span><span>-${parseFloat(t.discount_amount).toFixed(2)}</span></div>`:""}
    <div class="t-row total"><span>Total</span><span>${parseFloat(t.total_amount||0).toFixed(2)}</span></div>
    ${e>0?`<div class="t-row sub"><span>Payment Made</span><span>-${e.toFixed(2)}</span></div>`:""}
    <div class="t-row balance"><span>Balance Due</span><span>${I(i)}</span></div>
  </div>
</div>

<div class="bottom-row">
  <div>
    <div class="bottom-label">Notes</div>
    <div class="bottom-text">${t.notes||"Thanks for your business."}</div>
  </div>
  <div>
    <div class="bottom-label">Payment Options</div>
    <div class="payment-method">
      <span class="pay-chip">PayPal</span>
      <span class="pay-chip">Bank Transfer</span>
      <span class="pay-chip">UPI</span>
    </div>
  </div>
</div>

<div class="terms-section">
  <div class="bottom-label">Terms &amp; Conditions</div>
  <div class="bottom-text">${t.terms_conditions||"Your company's Terms and Conditions will be displayed here. You can add it in the Invoice Preferences page under Settings."}</div>
</div>
</div>

<script>
async function downloadPDF() {
  const btn = document.querySelector('.dl-btn');
  btn.textContent = '⏳ Generating...'; btn.disabled = true;
  try {
    const el = document.getElementById('invoice-content');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = (canvas.height * pdfW) / canvas.width;
    const pageH = pdf.internal.pageSize.getHeight();
    let yOffset = 0;
    while (yOffset < pdfH) {
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, -yOffset, pdfW, pdfH);
      yOffset += pageH;
    }
    pdf.save('Invoice_${t.invoice_number}_BW.pdf');
    btn.textContent = '✓ Downloaded!';
    setTimeout(()=>{ btn.textContent='⬇ Download PDF'; btn.disabled=false; }, 2000);
  } catch(e) { btn.textContent='✗ Error - Retry'; btn.disabled=false; }
}
</script>
</body></html>`}function _(t){T(t),parseFloat(t.total_amount);let e=t.items||[],i=parseFloat(t.gst_amount||0);return`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<title>Invoice ${t.invoice_number}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#222;background:#f5f5f5;padding:24px;}
.page{background:#fff;max-width:680px;margin:0 auto;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,0.12);}
/* ── Wave Header ── */
.wave-header{position:relative;height:130px;background:#fff;overflow:hidden;}
.wave-bg{position:absolute;top:0;left:0;right:0;bottom:0;}
.wave-teal{position:absolute;top:0;left:0;width:62%;height:100%;background:#1aada8;clip-path:polygon(0 0, 100% 0, 85% 100%, 0% 100%);}
.wave-teal-2{position:absolute;top:0;left:0;width:58%;height:100%;background:#17a099;clip-path:polygon(0 0, 100% 0, 80% 100%, 0% 100%);opacity:0.5;}
.wave-bottom-teal{position:absolute;bottom:0;right:0;width:50%;height:35%;background:#1aada8;clip-path:polygon(20% 100%, 100% 0%, 100% 100%);}
.wave-bottom-gold{position:absolute;bottom:0;right:0;width:50%;height:35%;background:linear-gradient(90deg,#c9a84c,#e8c96b);clip-path:polygon(18% 100%, 100% 0%, 100% 100%);opacity:0.7;}
.header-content{position:relative;z-index:10;display:flex;justify-content:space-between;align-items:center;height:100%;padding:0 32px;}
.inv-title-block .inv-word{font-size:36px;font-weight:900;color:#fff;letter-spacing:0.06em;line-height:1;}
/* The circle 'O' in INVOICE */
.inv-word span.circle-o{display:inline-block;position:relative;}
.inv-word span.circle-o::after{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:22px;height:22px;border:2px solid rgba(255,255,255,0.7);border-radius:50%;}
.brand-block{text-align:right;}
.brand-hexagon{display:flex;justify-content:flex-end;margin-bottom:6px;}
.hex-icon{width:28px;height:28px;background:rgba(255,255,255,0.2);clip-path:polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%);border:2px solid rgba(255,255,255,0.5);}
.brand-name{font-size:15px;font-weight:700;color:#fff;text-align:right;}
.brand-tag{font-size:10px;color:rgba(255,255,255,0.75);text-align:right;letter-spacing:0.08em;}
/* ── Body ── */
.body-content{padding:24px 32px 0;}
.invoice-to-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;}
.invoice-to-block .it-label{font-size:12px;font-weight:700;color:#333;margin-bottom:6px;}
.invoice-to-block .name{font-size:14px;font-weight:700;color:#111;margin-bottom:3px;}
.invoice-to-block .detail{font-size:11px;color:#555;line-height:1.7;}
.meta-inv-block{text-align:right;}
.meta-inv-block table{margin-left:auto;}
.meta-inv-block td{padding:3px 4px;font-size:11px;}
.meta-inv-block td:first-child{color:#555;padding-right:10px;text-align:right;}
.meta-inv-block td:last-child{font-weight:600;color:#111;}
/* ── Items Table ── */
.items-table{width:100%;border-collapse:collapse;margin-bottom:0;}
.items-table thead tr{background:#1aada8;}
.items-table th{color:#fff;padding:9px 10px;font-size:11px;font-weight:700;text-align:left;}
.items-table th.center{text-align:center;}
.items-table th.right{text-align:right;}
.items-table tbody tr{border-bottom:1px solid #f0f0f0;}
.items-table td{padding:9px 10px;font-size:11px;}
.items-table td.center{text-align:center;}
.items-table td.right{text-align:right;}
/* ── Bottom Section ── */
.bottom-section{display:flex;justify-content:space-between;padding:18px 32px;border-top:1px solid #eee;gap:24px;}
.payment-info-col{flex:1;}
.pay-label{font-size:11px;font-weight:700;color:#111;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;}
.pay-row{display:flex;gap:8px;font-size:11px;color:#555;margin-bottom:4px;}
.pay-row span:first-child{min-width:80px;color:#777;}
.totals-col{min-width:220px;text-align:right;}
.t-row{display:flex;justify-content:space-between;padding:4px 0;font-size:11px;color:#555;}
.t-row.total-row{background:#1aada8;color:#fff;font-weight:700;padding:7px 10px;margin-top:4px;font-size:13px;}
/* ── Footer ── */
.footer-bar{display:flex;justify-content:space-between;align-items:flex-end;padding:16px 32px 20px;position:relative;}
.footer-wave-left{position:absolute;bottom:0;left:0;width:40%;height:60%;background:#1aada8;clip-path:polygon(0 100%, 100% 100%, 85% 0%, 0 40%);opacity:0.15;z-index:0;}
.footer-wave-right{position:absolute;bottom:0;right:0;width:45%;height:70%;background:#1aada8;clip-path:polygon(15% 100%, 100% 100%, 100% 0%, 0 60%);opacity:0.15;z-index:0;}
.footer-wave-gold{position:absolute;bottom:0;right:0;width:44%;height:68%;background:linear-gradient(135deg,#c9a84c,#e8c96b);clip-path:polygon(16% 100%, 100% 100%, 100% 0%, 0 62%);opacity:0.12;z-index:0;}
.sig-block{position:relative;z-index:1;}
.sig-name{font-size:13px;font-style:italic;color:#555;font-weight:600;margin-bottom:2px;}
.sig-line{border-bottom:1px solid #333;width:100px;margin-bottom:2px;}
.sig-label{font-size:10px;color:#777;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;}
.contact-block{position:relative;z-index:1;text-align:right;}
.contact-title{font-size:11px;font-weight:700;color:#333;margin-bottom:6px;text-align:right;}
.contact-row{font-size:11px;color:#555;text-align:right;margin-bottom:3px;}
.terms-block{padding:0 32px 20px;}
.terms-label{font-size:11px;font-weight:700;color:#333;margin-bottom:4px;}
.terms-text{font-size:10px;color:#777;line-height:1.5;}
.dl-btn{position:fixed;top:16px;right:16px;background:#1aada8;color:#fff;border:none;padding:10px 22px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;z-index:9999;box-shadow:0 2px 8px rgba(26,173,168,0.4);}
@media print{.dl-btn{display:none;}}
</style></head>
<body>
<button class="dl-btn" onclick="downloadPDF()">⬇ Download PDF</button>
<div class="page" id="invoice-content">

  <!-- WAVE HEADER -->
  <div class="wave-header">
    <div class="wave-bg">
      <div class="wave-teal-2"></div>
      <div class="wave-teal"></div>
      <div class="wave-bottom-teal"></div>
      <div class="wave-bottom-gold"></div>
    </div>
    <div class="header-content">
      <div class="inv-title-block">
        <div class="inv-word">INV<span class="circle-o">O</span>ICE</div>
      </div>
      <div class="brand-block">
        <div class="brand-hexagon">
          <div class="hex-icon" style="margin-right:4px"></div>
          <div class="hex-icon"></div>
        </div>
        <div class="brand-name">${t.company_name||"BRAND NAME"}</div>
        <div class="brand-tag">TAGLINE HERE</div>
      </div>
    </div>
  </div>

  <!-- BODY -->
  <div class="body-content">
    <div class="invoice-to-row">
      <div class="invoice-to-block">
        <div class="it-label">Invoice To:</div>
        <div class="name">${t.customer?.name||"—"}</div>
        <div class="detail">
          P : ${t.customer?.mobile||"000 000 000 00"}<br>
          E : ${t.customer?.email||"Your mail goes here"}<br>
          A : ${t.customer?.address||"Your address goes here"}
        </div>
      </div>
      <div class="meta-inv-block">
        <table>
          <tr><td>Invoice No:</td><td>${t.invoice_number}</td></tr>
          <tr><td>Date :</td><td>${$(t.invoice_date)}</td></tr>
          <tr><td>Due Date :</td><td>${$(t.due_date)}</td></tr>
        </table>
      </div>
    </div>

    <table class="items-table">
      <thead>
        <tr>
          <th style="width:32px">SL</th>
          <th>Item Description</th>
          <th class="right" style="width:75px">Price</th>
          <th class="center" style="width:55px">Qty.</th>
          <th class="right" style="width:85px">Total</th>
        </tr>
      </thead>
      <tbody>
        ${e.map((t,e)=>`
        <tr>
          <td style="color:#aaa;font-size:11px">${String(e+1).padStart(2,"0")}</td>
          <td>${t.product_name}</td>
          <td class="right">₹${parseFloat(t.price).toFixed(2)}</td>
          <td class="center">${t.quantity}</td>
          <td class="right">₹${parseFloat(t.amount).toFixed(2)}</td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>

  <!-- BOTTOM SECTION -->
  <div class="bottom-section">
    <div class="payment-info-col">
      <div class="pay-label">Payment Info</div>
      <div class="pay-row"><span>Account No :</span><span>${t.bank_account||"—"}</span></div>
      <div class="pay-row"><span>A/C Name :</span><span>${t.company_name||"Your Company"}</span></div>
      <div class="pay-row"><span>Branch Name :</span><span>${t.bank_branch||"—"}</span></div>
    </div>
    <div class="totals-col">
      <div class="t-row"><span>Sub Total :</span><span>₹${parseFloat(t.subtotal||0).toFixed(2)}</span></div>
      <div class="t-row"><span>Discount :</span><span>₹${parseFloat(t.discount_amount||0).toFixed(2)}</span></div>
      <div class="t-row"><span>Tax - ${t.gst_rate||0}% :</span><span>₹${i.toFixed(2)}</span></div>
      <div class="t-row total-row"><span>Total :</span><span>${I(t.total_amount||0)}</span></div>
    </div>
  </div>

  <!-- TERMS -->
  <div class="terms-block">
    <div class="terms-label">Terms &amp; Conditions:</div>
    <div class="terms-text">${t.terms_conditions||"Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy"}</div>
  </div>

  <!-- FOOTER WAVE -->
  <div class="footer-bar">
    <div class="footer-wave-left"></div>
    <div class="footer-wave-right"></div>
    <div class="footer-wave-gold"></div>
    <div class="sig-block">
      <div class="sig-name">${t.authorised_by||"Authorised Signatory"}</div>
      <div class="sig-line"></div>
      <div class="sig-label">Signature</div>
    </div>
    <div class="contact-block">
      <div class="contact-title">Get in Touch</div>
      <div class="contact-row">${t.company_phone||"000 000 000"} 📞</div>
      <div class="contact-row">${t.company_email||"Your mail goes here"} 📍</div>
    </div>
  </div>

</div>

<script>
async function downloadPDF() {
  const btn = document.querySelector('.dl-btn');
  btn.textContent = '⏳ Generating...'; btn.disabled = true;
  try {
    const el = document.getElementById('invoice-content');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = (canvas.height * pdfW) / canvas.width;
    const pageH = pdf.internal.pageSize.getHeight();
    let yOffset = 0;
    while (yOffset < pdfH) {
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, -yOffset, pdfW, pdfH);
      yOffset += pageH;
    }
    pdf.save('Invoice_${t.invoice_number}_TealWave.pdf');
    btn.textContent = '✓ Downloaded!';
    setTimeout(()=>{ btn.textContent='⬇ Download PDF'; btn.disabled=false; }, 2000);
  } catch(e) { btn.textContent='✗ Error - Retry'; btn.disabled=false; }
}
</script>
</body></html>`}let P={draft:{color:"#6b7280",bg:"#f3f4f6",Icon:p.Clock},sent:{color:"#f59e0b",bg:"#fef3c7",Icon:l.Send},paid:{color:"#059669",bg:"#d1fae5",Icon:c.CheckCircle},overdue:{color:"#dc2626",bg:"#fee2e2",Icon:x.AlertCircle}};function A({status:t,onClick:i}){let a=P[t]||P.draft;return(0,e.jsxs)("button",{onClick:i,style:{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:600,background:a.bg,color:a.color,border:"none",cursor:i?"pointer":"default"},children:[(0,e.jsx)(a.Icon,{size:11}),t]})}function W({label:t,value:i,sub:a,color:o,icon:d,accent:s}){return(0,e.jsx)("div",{style:{background:"var(--card-bg)",border:"1px solid var(--border)",borderRadius:14,padding:"16px 18px",borderLeft:`4px solid ${s||o||"var(--brand)"}`,display:"flex",flexDirection:"column",gap:4,minWidth:0},children:(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)",fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:4},children:t}),(0,e.jsx)("div",{style:{fontWeight:800,fontSize:20,color:o||"var(--text)",lineHeight:1},children:i}),a&&(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)",marginTop:3},children:a})]}),d&&(0,e.jsx)("div",{style:{width:36,height:36,borderRadius:10,background:s?`${s}18`:"var(--brand-bg)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:(0,e.jsx)(d,{size:16,color:s||"var(--brand)"})})]})})}function O({stats:t,periodLabel:i}){let a=t.totalAmt>0?(t.totalPaid/t.totalAmt*100).toFixed(1):"0.0";return(0,e.jsxs)("div",{style:{background:"linear-gradient(135deg,#0b1c33 0%,#0f3a6b 60%,#1f4775 100%)",borderRadius:16,padding:"20px 24px",marginBottom:20,color:"#fff",position:"relative",overflow:"hidden"},children:[(0,e.jsx)("div",{style:{position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:16,position:"relative"},children:[(0,e.jsxs)("div",{children:[(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[(0,e.jsx)(m.BarChart2,{size:16,color:"rgba(255,255,255,0.7)"}),(0,e.jsxs)("span",{style:{fontSize:12,color:"rgba(255,255,255,0.7)",fontWeight:500},children:["Invoice Report — ",i]})]}),(0,e.jsx)("div",{style:{fontSize:28,fontWeight:900,letterSpacing:"-0.02em"},children:I(t.totalAmt)}),(0,e.jsxs)("div",{style:{fontSize:12,color:"rgba(255,255,255,0.65)",marginTop:2},children:["Total Invoice Value · ",t.total," invoices"]})]}),(0,e.jsx)("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:[{v:I(t.totalPaid),l:"Collected",c:"#4ade80"},{v:I(t.totalBalance),l:"Balance Due",c:t.totalBalance>0?"#f87171":"#4ade80"},{v:`${a}%`,l:"Collection Rate",c:"#fbbf24"},{v:t.overdueCount,l:"Overdue",c:"#f87171"}].map((t,i)=>(0,e.jsxs)("div",{style:{textAlign:"center"},children:[(0,e.jsx)("div",{style:{fontSize:18,fontWeight:800,color:t.c},children:t.v}),(0,e.jsx)("div",{style:{fontSize:11,color:"rgba(255,255,255,0.6)"},children:t.l})]},i))})]}),t.totalAmt>0&&(0,e.jsxs)("div",{style:{marginTop:14},children:[(0,e.jsx)("div",{style:{height:6,background:"rgba(255,255,255,0.15)",borderRadius:4,overflow:"hidden"},children:(0,e.jsx)("div",{style:{height:"100%",borderRadius:4,width:`${Math.min(100,t.totalPaid/t.totalAmt*100)}%`,background:"linear-gradient(90deg,#4ade80,#22c55e)",transition:"width 0.6s ease"}})}),(0,e.jsxs)("div",{style:{fontSize:10,color:"rgba(255,255,255,0.5)",marginTop:4},children:["Collection progress: ",a,"%"]})]})]})}function N({filters:t,setFilters:i,creators:a,prefixes:o}){return(0,e.jsxs)("div",{style:{background:"var(--card-bg)",border:"1px solid var(--border)",borderRadius:14,padding:"14px 16px",marginBottom:16},children:[(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:12},children:[(0,e.jsx)(f.Filter,{size:13,color:"var(--brand)"}),(0,e.jsx)("span",{style:{fontSize:12,fontWeight:700,color:"var(--text)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"Filters"})]}),(0,e.jsxs)("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"},children:[(0,e.jsxs)("div",{style:{flex:"1 1 220px",minWidth:0},children:[(0,e.jsx)("label",{style:{fontSize:10,fontWeight:600,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.05em",display:"block",marginBottom:5},children:"Search"}),(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8,background:"var(--bg)",border:"1px solid var(--border)",borderRadius:8,padding:"7px 10px"},children:[(0,e.jsx)(d.Search,{size:13,color:"var(--muted)",style:{flexShrink:0}}),(0,e.jsx)("input",{placeholder:"Invoice # or customer...",value:t.search,onChange:t=>i(e=>({...e,search:t.target.value})),style:{background:"transparent",border:"none",outline:"none",fontSize:12,color:"var(--text)",width:"100%"}}),t.search&&(0,e.jsx)("button",{onClick:()=>i(t=>({...t,search:""})),style:{background:"none",border:"none",cursor:"pointer",padding:0},children:(0,e.jsx)(g.X,{size:12,color:"var(--muted)"})})]})]}),["all","today","week","month","year"].map(a=>(0,e.jsx)("button",{onClick:()=>i(t=>({...t,period:a})),style:{padding:"6px 12px",borderRadius:8,fontSize:11,fontWeight:600,border:"none",cursor:"pointer",background:t.period===a?"var(--brand)":"var(--bg)",color:t.period===a?"#fff":"var(--text)",border:t.period===a?"1px solid var(--brand)":"1px solid var(--border)",transition:"all 0.15s",marginTop:18},children:{all:"All",today:"Today",week:"Week",month:"Month",year:"Year"}[a]},a)),["all","draft","sent","paid","overdue"].map(a=>(0,e.jsx)("button",{onClick:()=>i(t=>({...t,status:a})),style:{padding:"6px 12px",borderRadius:8,fontSize:11,fontWeight:600,border:"none",cursor:"pointer",textTransform:"capitalize",background:t.status===a?"var(--brand)":"var(--bg)",color:t.status===a?"#fff":"var(--text)",border:t.status===a?"1px solid var(--brand)":"1px solid var(--border)",transition:"all 0.15s",marginTop:18},children:"all"===a?"All Status":a},a)),(0,e.jsxs)("button",{onClick:()=>i({search:"",period:"all",status:"all",prefix:"all",creator:"all"}),style:{padding:"7px 14px",borderRadius:8,fontSize:11,fontWeight:600,background:"var(--bg)",color:"var(--muted)",border:"1px solid var(--border)",cursor:"pointer",display:"flex",alignItems:"center",gap:5,marginTop:18},children:[(0,e.jsx)(g.X,{size:11}),"Clear"]})]})]})}function E({open:t,onClose:a,invoice:o,onUpdate:d,toast:s}){let[n,l]=(0,i.useState)(o?.status||"draft"),[r,c]=(0,i.useState)(!1);if((0,i.useEffect)(()=>{o&&l(o.status)},[o]),!t)return null;let p=async()=>{c(!0);let t=localStorage.getItem("zetsap_token");try{let e=await fetch(`${C}/admin/invoices/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json",Accept:"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({status:n})}),i=await e.json();if(!e.ok)return void s(i.message||"Failed","error");s(`Status updated to ${n}`,"success"),d(),a()}catch{s("Network error","error")}finally{c(!1)}};return(0,e.jsx)("div",{className:"modal-backdrop",onClick:t=>t.target===t.currentTarget&&a(),children:(0,e.jsxs)("div",{className:"modal-box modal-sm",children:[(0,e.jsxs)("div",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[(0,e.jsx)("h3",{style:{fontWeight:700,fontSize:16},children:"Update Status"}),(0,e.jsx)("button",{className:"btn-icon",onClick:a,children:(0,e.jsx)(g.X,{size:18})})]}),(0,e.jsxs)("div",{style:{padding:20},children:[(0,e.jsxs)("p",{style:{fontSize:13,marginBottom:14,color:"var(--muted)"},children:["Invoice: ",(0,e.jsx)("strong",{children:o?.invoice_number})]}),[{value:"draft",color:"#6b7280",bg:"#f3f4f6"},{value:"sent",color:"#f59e0b",bg:"#fef3c7"},{value:"paid",color:"#059669",bg:"#d1fae5"},{value:"overdue",color:"#dc2626",bg:"#fee2e2"}].map(t=>(0,e.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",border:n===t.value?`2px solid ${t.color}`:"1px solid var(--border)",borderRadius:8,cursor:"pointer",background:n===t.value?t.bg:"var(--card-bg)",marginBottom:8},children:[(0,e.jsx)("input",{type:"radio",name:"status",value:t.value,checked:n===t.value,onChange:()=>l(t.value),style:{accentColor:t.color}}),(0,e.jsx)("span",{style:{fontWeight:500,flex:1,textTransform:"capitalize"},children:t.value})]},t.value))]}),(0,e.jsxs)("div",{style:{padding:"12px 20px",borderTop:"1px solid var(--border)",display:"flex",gap:10,justifyContent:"flex-end"},children:[(0,e.jsx)("button",{className:"btn btn-outline btn-sm",onClick:a,children:"Cancel"}),(0,e.jsx)("button",{className:"btn btn-brand btn-sm",onClick:p,disabled:r,children:r?"Updating...":"Update"})]})]})})}function H({open:t,onClose:a,invoice:o,onDeleted:d,toast:s}){let[n,l]=(0,i.useState)(!1);if(!t||!o)return null;let r=async()=>{l(!0);let t=localStorage.getItem("zetsap_token");try{let e=await fetch(`${C}/admin/invoices/${o.id}`,{method:"DELETE",headers:{Accept:"application/json",Authorization:`Bearer ${t}`}}),i=await e.json();if(!e.ok)return void s(i.message||"Failed","error");s(i.message||"Invoice deleted","success"),d(),a()}catch{s("Network error","error")}finally{l(!1)}};return(0,e.jsx)("div",{className:"modal-backdrop",onClick:t=>t.target===t.currentTarget&&a(),children:(0,e.jsxs)("div",{className:"modal-box modal-sm",children:[(0,e.jsxs)("div",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[(0,e.jsx)("h3",{style:{fontWeight:700,fontSize:16,color:"#dc2626"},children:"Delete Invoice"}),(0,e.jsx)("button",{className:"btn-icon",onClick:a,children:(0,e.jsx)(g.X,{size:18})})]}),(0,e.jsxs)("div",{style:{padding:20},children:[(0,e.jsx)("div",{style:{display:"flex",justifyContent:"center",marginBottom:16},children:(0,e.jsx)("div",{style:{width:56,height:56,borderRadius:"50%",background:"#fee2e2",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,e.jsx)(w.Trash2,{size:24,color:"#dc2626"})})}),(0,e.jsx)("p",{style:{fontSize:14,textAlign:"center",marginBottom:6},children:"Are you sure you want to delete"}),(0,e.jsxs)("p",{style:{fontSize:15,fontWeight:700,textAlign:"center",color:"var(--brand)",marginBottom:12},children:[o.invoice_number,"?"]}),(0,e.jsxs)("div",{style:{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:8,padding:"10px 14px",fontSize:12,color:"#dc2626"},children:[(0,e.jsx)("strong",{children:"Warning:"})," This cannot be undone. Stock will be restored to inventory."]}),"draft"!==o.status&&(0,e.jsxs)("div",{style:{background:"#fef3c7",border:"1px solid #fcd34d",borderRadius:8,padding:"10px 14px",fontSize:12,color:"#92400e",marginTop:10},children:[(0,e.jsx)("strong",{children:"Note:"})," Only draft invoices can be deleted."]})]}),(0,e.jsxs)("div",{style:{padding:"12px 20px",borderTop:"1px solid var(--border)",display:"flex",gap:10,justifyContent:"flex-end"},children:[(0,e.jsx)("button",{className:"btn btn-outline btn-sm",onClick:a,children:"Cancel"}),(0,e.jsx)("button",{onClick:r,disabled:n||"draft"!==o.status,style:{background:"draft"===o.status?"#dc2626":"#9ca3af",color:"#fff",border:"none",padding:"6px 14px",borderRadius:8,cursor:"draft"===o.status?"pointer":"not-allowed",display:"flex",alignItems:"center",gap:6,fontSize:12,fontWeight:600},children:n?"Deleting...":(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(w.Trash2,{size:13}),"Delete"]})})]})]})})}function L({open:t,onClose:i,invoice:a}){if(!t||!a)return null;let o=T(a),d=(parseFloat(a.total_amount)||0)-o;return(0,e.jsx)("div",{className:"modal-backdrop",onClick:t=>t.target===t.currentTarget&&i(),children:(0,e.jsxs)("div",{className:"modal-box",style:{maxWidth:600,maxHeight:"85vh",overflowY:"auto"},children:[(0,e.jsxs)("div",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:"var(--card-bg)",zIndex:10},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h3",{style:{fontWeight:700,fontSize:16},children:"Invoice Details"}),(0,e.jsx)("p",{style:{fontSize:12,color:"var(--muted)"},children:a.invoice_number})]}),(0,e.jsx)("button",{className:"btn-icon",onClick:i,children:(0,e.jsx)(g.X,{size:18})})]}),(0,e.jsxs)("div",{style:{padding:20},children:[(0,e.jsxs)("div",{style:{marginBottom:20,padding:"12px",background:"var(--brand-bg)",borderRadius:10},children:[(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[(0,e.jsx)(h.User,{size:14,color:"var(--brand)"}),(0,e.jsx)("span",{style:{fontWeight:600},children:"Customer"})]}),(0,e.jsx)("div",{children:(0,e.jsx)("strong",{children:a.customer?.name})}),(0,e.jsx)("div",{style:{fontSize:12,color:"var(--muted)"},children:a.customer?.mobile}),(0,e.jsx)("div",{style:{fontSize:12,color:"var(--muted)"},children:a.customer?.email})]}),(0,e.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)"},children:"Invoice Date"}),(0,e.jsx)("div",{style:{fontWeight:500},children:$(a.invoice_date)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)"},children:"Due Date"}),(0,e.jsx)("div",{style:{fontWeight:500},children:$(a.due_date)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)"},children:"Created By"}),(0,e.jsx)("div",{style:{fontWeight:500},children:a.creator?.name||"—"})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)"},children:"Status"}),(0,e.jsx)(A,{status:a.status})]})]}),(0,e.jsxs)("table",{style:{width:"100%",fontSize:12,borderCollapse:"collapse",marginBottom:16},children:[(0,e.jsx)("thead",{children:(0,e.jsxs)("tr",{style:{borderBottom:"1px solid var(--border)"},children:[(0,e.jsx)("th",{style:{textAlign:"left",padding:"8px 4px"},children:"Product"}),(0,e.jsx)("th",{style:{textAlign:"center",padding:"8px 4px"},children:"Qty"}),(0,e.jsx)("th",{style:{textAlign:"right",padding:"8px 4px"},children:"Price"}),(0,e.jsx)("th",{style:{textAlign:"right",padding:"8px 4px"},children:"Amount"})]})}),(0,e.jsx)("tbody",{children:(a.items||[]).map(t=>(0,e.jsxs)("tr",{style:{borderBottom:"1px solid var(--border)"},children:[(0,e.jsx)("td",{style:{padding:"8px 4px"},children:t.product_name}),(0,e.jsx)("td",{style:{textAlign:"center",padding:"8px 4px"},children:t.quantity}),(0,e.jsxs)("td",{style:{textAlign:"right",padding:"8px 4px"},children:["₹",parseFloat(t.price).toFixed(2)]}),(0,e.jsxs)("td",{style:{textAlign:"right",padding:"8px 4px"},children:["₹",parseFloat(t.amount).toFixed(2)]})]},t.id))})]}),(0,e.jsxs)("div",{style:{background:"var(--bg)",padding:12,borderRadius:8},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[(0,e.jsx)("span",{style:{fontSize:12,color:"var(--muted)"},children:"Subtotal"}),(0,e.jsxs)("span",{children:["₹",parseFloat(a.subtotal||0).toFixed(2)]})]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[(0,e.jsx)("span",{style:{fontSize:12,color:"var(--muted)"},children:"GST"}),(0,e.jsxs)("span",{children:["₹",parseFloat(a.gst_amount||0).toFixed(2)]})]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",paddingTop:6,borderTop:"1px solid var(--border)",fontWeight:600},children:[(0,e.jsx)("span",{children:"Total"}),(0,e.jsxs)("span",{style:{color:"var(--brand)"},children:["₹",parseFloat(a.total_amount||0).toFixed(2)]})]}),o>0&&(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginTop:4,color:"#059669",fontWeight:600},children:[(0,e.jsx)("span",{children:"Balance Due"}),(0,e.jsxs)("span",{children:["₹",d.toFixed(2)]})]})]})]})]})})}let Y=[{id:"classic",name:"Classic",description:"Red logo · gray meta table · notes + payment bottom",accentColor:"#e53e3e",labelBg:"#e53e3e",preview:({selected:t})=>(0,e.jsxs)("div",{style:{width:"100%",height:"100%",background:"#fff",padding:"8px 10px",fontFamily:"Arial,sans-serif"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6},children:[(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:5},children:[(0,e.jsx)("div",{style:{width:20,height:20,borderRadius:"50%",background:"#e53e3e",flexShrink:0}}),(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{width:28,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:38,height:3,background:"#aaa",borderRadius:1}})]})]}),(0,e.jsx)("div",{style:{width:44,height:10,background:"#111",borderRadius:1}})]}),(0,e.jsx)("div",{style:{border:"1px solid #ddd",borderRadius:1,marginBottom:5},children:[1,2,3].map(t=>(0,e.jsxs)("div",{style:{display:"flex",borderBottom:t<3?"1px solid #eee":"none"},children:[(0,e.jsx)("div",{style:{flex:1,height:7,background:"#f7f7f7",borderRight:"1px solid #eee",margin:0}}),(0,e.jsx)("div",{style:{flex:2,height:7}})]},t))}),(0,e.jsx)("div",{style:{background:"#f0f0f0",height:6,marginBottom:3,borderRadius:1}}),(0,e.jsxs)("div",{style:{border:"1px solid #ddd",padding:4,marginBottom:5,borderRadius:1},children:[(0,e.jsx)("div",{style:{width:36,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:52,height:3,background:"#aaa",borderRadius:1}})]}),(0,e.jsxs)("div",{style:{border:"1px solid #ddd",borderRadius:1,overflow:"hidden",marginBottom:0},children:[(0,e.jsx)("div",{style:{background:"#f0f0f0",height:9,display:"flex",alignItems:"center",gap:4,padding:"0 4px"},children:["#","Item","Qty","Rate","Amt"].map(t=>(0,e.jsx)("div",{style:{flex:"Item"===t?3:1,height:4,background:"#999",borderRadius:1}},t))}),[1,2,3].map(t=>(0,e.jsx)("div",{style:{height:10,borderBottom:"1px solid #f0f0f0",display:"flex",alignItems:"center",gap:4,padding:"0 4px"},children:[1,2,3,4,5].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"#ddd",borderRadius:1}},t))},t))]}),(0,e.jsxs)("div",{style:{display:"flex",marginTop:0,border:"1px solid #ddd",borderTop:"none"},children:[(0,e.jsx)("div",{style:{flex:1,height:22,background:"#fff",borderRight:"1px solid #ddd"}}),(0,e.jsxs)("div",{style:{width:65,background:"#fff",padding:"3px 4px"},children:[[1,2,3].map(t=>(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:2},children:[(0,e.jsx)("div",{style:{width:20,height:3,background:"#ddd",borderRadius:1}}),(0,e.jsx)("div",{style:{width:16,height:3,background:"#ddd",borderRadius:1}})]},t)),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",borderTop:"1px solid #ddd",paddingTop:2},children:[(0,e.jsx)("div",{style:{width:22,height:4,background:"#e53e3e",borderRadius:1}}),(0,e.jsx)("div",{style:{width:16,height:4,background:"#e53e3e",borderRadius:1}})]})]})]})]})},{id:"corporate",name:"Corporate Blue",description:"Navy header · Bill To + Ship To · blue balance row",accentColor:"#1a3a5c",labelBg:"#1a3a5c",preview:({selected:t})=>(0,e.jsx)("div",{style:{width:"100%",height:"100%",background:"#f0f0f0",padding:6,fontFamily:"Arial,sans-serif"},children:(0,e.jsxs)("div",{style:{background:"#fff",height:"100%",padding:"7px 8px",boxShadow:"0 1px 4px rgba(0,0,0,0.15)"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{width:46,height:6,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:34,height:3,background:"#aaa",borderRadius:1}})]}),(0,e.jsxs)("div",{style:{textAlign:"right"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:2,marginBottom:3},children:[(0,e.jsx)("div",{style:{width:10,height:10,background:"#4a90d9",clipPath:"polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%)"}}),(0,e.jsx)("div",{style:{width:10,height:10,background:"#e07b54",clipPath:"polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%)",marginTop:4}})]}),(0,e.jsx)("div",{style:{width:36,height:9,background:"#2c6fad",borderRadius:1}})]})]}),(0,e.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:2,marginBottom:5,border:"1px solid #ddd"},children:[(0,e.jsxs)("div",{style:{padding:"4px 5px",borderRight:"1px solid #ddd"},children:[(0,e.jsx)("div",{style:{width:22,height:3,background:"#333",borderRadius:1,marginBottom:3}}),(0,e.jsx)("div",{style:{width:32,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:40,height:3,background:"#aaa",borderRadius:1}})]}),(0,e.jsxs)("div",{style:{padding:"4px 5px"},children:[(0,e.jsx)("div",{style:{width:22,height:3,background:"#333",borderRadius:1,marginBottom:3}}),(0,e.jsx)("div",{style:{width:40,height:3,background:"#aaa",borderRadius:1}})]})]}),(0,e.jsxs)("div",{style:{border:"1px solid #ddd",borderRadius:1,overflow:"hidden"},children:[(0,e.jsx)("div",{style:{background:"#1a3a5c",height:9,display:"flex",alignItems:"center",gap:3,padding:"0 4px"},children:[1,2,3,4,5].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:4,background:"rgba(255,255,255,0.5)",borderRadius:1}},t))}),[1,2,3].map(t=>(0,e.jsx)("div",{style:{height:9,borderBottom:"1px solid #eee",display:"flex",alignItems:"center",gap:3,padding:"0 4px"},children:[1,2,3,4,5].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"#ddd",borderRadius:1}},t))},t))]}),(0,e.jsx)("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:3},children:(0,e.jsxs)("div",{style:{width:65},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"1px 3px"},children:[(0,e.jsx)("div",{style:{width:20,height:3,background:"#ddd"}}),(0,e.jsx)("div",{style:{width:16,height:3,background:"#ddd"}})]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"2px 3px",background:"#1a3a5c",marginTop:2},children:[(0,e.jsx)("div",{style:{width:20,height:4,background:"rgba(255,255,255,0.5)"}}),(0,e.jsx)("div",{style:{width:16,height:4,background:"rgba(255,255,255,0.5)"}})]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"2px 3px",background:"#2c6fad"},children:[(0,e.jsx)("div",{style:{width:24,height:4,background:"rgba(255,255,255,0.5)"}}),(0,e.jsx)("div",{style:{width:16,height:4,background:"rgba(255,255,255,0.5)"}})]})]})})]})})},{id:"bw-pro",name:"B&W Pro",description:"Black circle logo · discount column · balance box",accentColor:"#111111",labelBg:"#111111",preview:({selected:t})=>(0,e.jsxs)("div",{style:{width:"100%",height:"100%",background:"#fff",padding:"8px 10px",fontFamily:"Arial,sans-serif"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5},children:[(0,e.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",gap:5},children:[(0,e.jsx)("div",{style:{width:22,height:22,borderRadius:"50%",background:"#111",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,e.jsx)("div",{style:{width:6,height:8,background:"#fff",borderRadius:1}})}),(0,e.jsxs)("div",{style:{marginTop:2},children:[(0,e.jsx)("div",{style:{width:28,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:38,height:3,background:"#aaa",borderRadius:1}})]})]}),(0,e.jsxs)("div",{style:{textAlign:"right"},children:[(0,e.jsx)("div",{style:{width:44,height:10,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:34,height:3,background:"#aaa",borderRadius:1,marginLeft:"auto",marginBottom:2}}),(0,e.jsx)("div",{style:{width:28,height:7,background:"#333",borderRadius:1,marginLeft:"auto"}})]})]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:5},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{width:22,height:3,background:"#aaa",borderRadius:1,marginBottom:3}}),(0,e.jsx)("div",{style:{width:40,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:52,height:3,background:"#ccc",borderRadius:1}})]}),(0,e.jsx)("div",{style:{textAlign:"right"},children:[1,2,3,4,5].map(t=>(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:4,marginBottom:2},children:[(0,e.jsx)("div",{style:{width:26,height:3,background:"#ccc",borderRadius:1}}),(0,e.jsx)("div",{style:{width:20,height:3,background:"#555",borderRadius:1}})]},t))})]}),(0,e.jsxs)("div",{style:{border:"1px solid #eee",borderRadius:1,overflow:"hidden",marginBottom:4},children:[(0,e.jsx)("div",{style:{background:"#111",height:8,display:"flex",alignItems:"center",gap:2,padding:"0 3px"},children:[1,2,3,4,5,6].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"rgba(255,255,255,0.4)",borderRadius:1}},t))}),[1,2,3].map(t=>(0,e.jsx)("div",{style:{height:9,borderBottom:"1px solid #f0f0f0",display:"flex",alignItems:"center",gap:2,padding:"0 3px"},children:[1,2,3,4,5,6].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"#ddd",borderRadius:1}},t))},t))]}),(0,e.jsx)("div",{style:{display:"flex",justifyContent:"flex-end"},children:(0,e.jsxs)("div",{style:{width:70},children:[[1,2].map(t=>(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:2,padding:"0 2px"},children:[(0,e.jsx)("div",{style:{width:22,height:3,background:"#ddd"}}),(0,e.jsx)("div",{style:{width:16,height:3,background:"#ddd"}})]},t)),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"3px 4px",background:"#111",marginTop:2},children:[(0,e.jsx)("div",{style:{width:26,height:4,background:"rgba(255,255,255,0.5)"}}),(0,e.jsx)("div",{style:{width:18,height:4,background:"rgba(255,255,255,0.5)"}})]})]})})]})},{id:"teal-wave",name:"Teal Wave",description:"Curved teal header · wave footer · signature block",accentColor:"#1aada8",labelBg:"#1aada8",preview:({selected:t})=>(0,e.jsx)("div",{style:{width:"100%",height:"100%",background:"#f5f5f5",padding:5,fontFamily:"Arial,sans-serif"},children:(0,e.jsxs)("div",{style:{background:"#fff",height:"100%",overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.1)"},children:[(0,e.jsxs)("div",{style:{position:"relative",height:36,overflow:"hidden",background:"#fff",marginBottom:0},children:[(0,e.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"62%",height:"100%",background:"#1aada8",clipPath:"polygon(0 0, 100% 0, 85% 100%, 0% 100%)"}}),(0,e.jsx)("div",{style:{position:"absolute",bottom:0,right:0,width:"50%",height:"40%",background:"#1aada8",clipPath:"polygon(20% 100%, 100% 0%, 100% 100%)"}}),(0,e.jsx)("div",{style:{position:"absolute",bottom:0,right:0,width:"48%",height:"38%",background:"#c9a84c",clipPath:"polygon(22% 100%, 100% 0%, 100% 100%)",opacity:.7}}),(0,e.jsxs)("div",{style:{position:"absolute",top:0,left:0,right:0,bottom:0,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0 10px",zIndex:10},children:[(0,e.jsx)("div",{style:{width:32,height:7,background:"rgba(255,255,255,0.9)",borderRadius:1}}),(0,e.jsxs)("div",{style:{textAlign:"right"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:2,marginBottom:2},children:[(0,e.jsx)("div",{style:{width:8,height:8,background:"rgba(255,255,255,0.4)",clipPath:"polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%)"}}),(0,e.jsx)("div",{style:{width:8,height:8,background:"rgba(255,255,255,0.3)",clipPath:"polygon(25% 0%,75% 0%,100% 50%,75% 100%,25% 100%,0% 50%)"}})]}),(0,e.jsx)("div",{style:{width:22,height:4,background:"rgba(255,255,255,0.7)",borderRadius:1}})]})]})]}),(0,e.jsxs)("div",{style:{padding:"5px 8px"},children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{width:36,height:4,background:"#555",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:28,height:5,background:"#111",borderRadius:1,marginBottom:2}}),(0,e.jsx)("div",{style:{width:44,height:3,background:"#aaa",borderRadius:1}})]}),(0,e.jsx)("div",{children:[1,2,3].map(t=>(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:3,marginBottom:2},children:[(0,e.jsx)("div",{style:{width:22,height:3,background:"#ccc",borderRadius:1}}),(0,e.jsx)("div",{style:{width:18,height:3,background:"#555",borderRadius:1}})]},t))})]}),(0,e.jsxs)("div",{style:{border:"1px solid #eee",borderRadius:1,overflow:"hidden",marginBottom:4},children:[(0,e.jsx)("div",{style:{background:"#1aada8",height:8,display:"flex",alignItems:"center",gap:2,padding:"0 3px"},children:[1,2,3,4,5].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"rgba(255,255,255,0.5)",borderRadius:1}},t))}),[1,2,3].map(t=>(0,e.jsx)("div",{style:{height:8,borderBottom:"1px solid #f0f0f0",display:"flex",alignItems:"center",gap:2,padding:"0 3px"},children:[1,2,3,4,5].map(t=>(0,e.jsx)("div",{style:{flex:2===t?3:1,height:3,background:"#ddd",borderRadius:1}},t))},t))]}),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",borderTop:"1px solid #eee",paddingTop:4},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{width:28,height:3,background:"#555",borderRadius:1,marginBottom:3}}),[1,2,3].map(t=>(0,e.jsxs)("div",{style:{display:"flex",gap:3,marginBottom:2},children:[(0,e.jsx)("div",{style:{width:22,height:2,background:"#ddd"}}),(0,e.jsx)("div",{style:{width:18,height:2,background:"#bbb"}})]},t))]}),(0,e.jsxs)("div",{style:{width:58},children:[[1,2,3].map(t=>(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:2},children:[(0,e.jsx)("div",{style:{width:16,height:2,background:"#ddd"}}),(0,e.jsx)("div",{style:{width:14,height:2,background:"#ddd"}})]},t)),(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"2px 3px",background:"#1aada8",marginTop:2},children:[(0,e.jsx)("div",{style:{width:16,height:3,background:"rgba(255,255,255,0.5)"}}),(0,e.jsx)("div",{style:{width:14,height:3,background:"rgba(255,255,255,0.5)"}})]})]})]})]}),(0,e.jsxs)("div",{style:{position:"relative",height:18,marginTop:2,overflow:"hidden"},children:[(0,e.jsx)("div",{style:{position:"absolute",bottom:0,left:0,width:"40%",height:"100%",background:"#1aada8",opacity:.2,clipPath:"polygon(0 100%, 100% 100%, 85% 0%, 0 40%)"}}),(0,e.jsx)("div",{style:{position:"absolute",bottom:0,right:0,width:"45%",height:"100%",background:"#1aada8",opacity:.2,clipPath:"polygon(15% 100%, 100% 100%, 100% 0%, 0 60%)"}}),(0,e.jsx)("div",{style:{position:"absolute",bottom:0,right:0,width:"44%",height:"100%",background:"#c9a84c",opacity:.15,clipPath:"polygon(16% 100%, 100% 100%, 100% 0%, 0 62%)"}})]})]})})}];function U({tmpl:t,selected:i,onClick:a}){let o=t.preview;return(0,e.jsxs)("div",{onClick:a,style:{cursor:"pointer",borderRadius:12,border:i?`2.5px solid ${t.accentColor}`:"2px solid var(--border)",overflow:"hidden",transition:"all 0.2s",boxShadow:i?`0 0 0 3px ${t.accentColor}22, 0 6px 20px ${t.accentColor}18`:"0 1px 4px rgba(0,0,0,0.07)",transform:i?"translateY(-3px) scale(1.01)":"none",position:"relative"},children:[(0,e.jsx)("div",{style:{height:130,background:"var(--bg)",overflow:"hidden",position:"relative"},children:(0,e.jsx)("div",{style:{position:"absolute",inset:0},children:(0,e.jsx)(o,{selected:i})})}),(0,e.jsx)("div",{style:{padding:"9px 12px",background:i?t.labelBg:"var(--card-bg)",borderTop:`1px solid ${i?t.accentColor:"var(--border)"}`},children:(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{style:{fontSize:12,fontWeight:700,color:i?"#fff":"var(--text)"},children:t.name}),(0,e.jsx)("div",{style:{fontSize:10,color:i?"rgba(255,255,255,0.72)":"var(--muted)",marginTop:1},children:t.description})]}),i&&(0,e.jsx)("div",{style:{width:18,height:18,borderRadius:"50%",background:"rgba(255,255,255,0.25)",border:"2px solid rgba(255,255,255,0.6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:(0,e.jsx)(c.CheckCircle,{size:11,color:"#fff"})})]})})]})}function M({open:t,onClose:a,invoice:o,toast:d}){let[s,l]=(0,i.useState)("classic"),[r,c]=(0,i.useState)(!1);if(!t||!o)return null;let p=Y.find(t=>t.id===s);return(0,e.jsx)("div",{className:"modal-backdrop",onClick:t=>t.target===t.currentTarget&&a(),style:{zIndex:1e3},children:(0,e.jsxs)("div",{className:"modal-box",style:{maxWidth:700,width:"96vw",maxHeight:"92vh",overflowY:"auto"},children:[(0,e.jsxs)("div",{style:{padding:"18px 22px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"flex-start",position:"sticky",top:0,background:"var(--card-bg)",zIndex:10},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h3",{style:{fontWeight:800,fontSize:17},children:"Download Invoice"}),(0,e.jsxs)("p",{style:{fontSize:12,color:"var(--muted)",marginTop:2},children:[(0,e.jsx)("strong",{style:{color:"var(--brand)"},children:o.invoice_number})," · ",o.customer?.name," · ",I(o.total_amount)]})]}),(0,e.jsx)("button",{className:"btn-icon",onClick:a,children:(0,e.jsx)(g.X,{size:18})})]}),(0,e.jsxs)("div",{style:{padding:"18px 22px"},children:[(0,e.jsx)("div",{style:{fontSize:11,color:"var(--muted)",marginBottom:12,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em"},children:"Choose a template — 4 designs"}),(0,e.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14},children:Y.map(t=>(0,e.jsx)(U,{tmpl:t,selected:s===t.id,onClick:()=>l(t.id)},t.id))}),p&&(0,e.jsxs)("div",{style:{marginTop:14,padding:"10px 14px",borderRadius:9,background:`${p.accentColor}10`,border:`1px solid ${p.accentColor}30`,display:"flex",alignItems:"center",gap:10},children:[(0,e.jsx)("div",{style:{width:10,height:10,borderRadius:"50%",background:p.accentColor,flexShrink:0}}),(0,e.jsx)("span",{style:{fontSize:13,fontWeight:700,color:"var(--text)"},children:p.name}),(0,e.jsx)("span",{style:{fontSize:12,color:"var(--muted)"},children:p.description}),(0,e.jsx)("span",{style:{marginLeft:"auto",fontSize:11,color:"var(--muted)"},children:"Selected ✓"})]})]}),(0,e.jsxs)("div",{style:{padding:"12px 22px",borderTop:"1px solid var(--border)",display:"flex",gap:10,justifyContent:"flex-end",alignItems:"center",position:"sticky",bottom:0,background:"var(--card-bg)"},children:[(0,e.jsx)("span",{style:{fontSize:11,color:"var(--muted)",marginRight:"auto"},children:"Opens in new tab · click Download PDF button inside"}),(0,e.jsx)("button",{className:"btn btn-outline btn-sm",onClick:a,children:"Cancel"}),(0,e.jsx)("button",{onClick:()=>{c(!0);try{let t,e;t=(({classic:B,corporate:R,"bw-pro":F,"teal-wave":_})[s]||B)(o),(e=window.open("","_blank"))?(e.document.write(t),e.document.close()):alert("Please allow popups for this site to download invoices."),setTimeout(()=>{c(!1),d?.('Invoice opened — click "Download PDF" in the new tab',"success"),a()},500)}catch{c(!1),d?.("Failed to open invoice. Please allow popups.","error")}},disabled:r,style:{display:"flex",alignItems:"center",gap:7,padding:"8px 20px",borderRadius:8,fontSize:13,fontWeight:700,border:"none",background:r?"#9ca3af":p?.accentColor||"var(--brand)",color:"#fff",cursor:r?"not-allowed":"pointer",transition:"all 0.2s",boxShadow:r?"none":`0 2px 8px ${p?.accentColor||"var(--brand)"}44`},children:r?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(b.RefreshCw,{size:14,style:{animation:"spin 0.8s linear infinite"}}),"Preparing..."]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(n.Download,{size:14}),"Download PDF"]})})]})]})})}t.s(["default",0,function(){let t=(0,a.useRouter)(),{state:d,toast:l}=(0,z.useApp)(),[p,g]=(0,i.useState)([]),[m,f]=(0,i.useState)(!0),[B,R]=(0,i.useState)({search:"",period:"all",status:"all",prefix:"all",creator:"all"}),[F,_]=(0,i.useState)(!1),[P,Y]=(0,i.useState)(!1),[U,G]=(0,i.useState)(!1),[q,V]=(0,i.useState)(!1),[X,J]=(0,i.useState)(null),Q=async()=>{f(!0);let t=localStorage.getItem("zetsap_token");try{let e=await fetch(`${C}/admin/invoices`,{headers:{Accept:"application/json",Authorization:`Bearer ${t}`}}),i=await e.json();if(e.ok){let t=i.invoices||i.data||i;g(Array.isArray(t)?t:[])}else l(i.message||"Failed to fetch","error"),g(d.invoices||[])}catch{g(d.invoices||[])}finally{f(!1)}};(0,i.useEffect)(()=>{Q()},[]);let Z=(0,i.useMemo)(()=>{let t=new Map;return p.forEach(e=>{e.creator?.id&&t.set(e.creator.id,e.creator)}),Array.from(t.values())},[p]),K=(0,i.useMemo)(()=>{let t=new Set;return p.forEach(e=>{if(e.invoice_number){let i=e.invoice_number.match(/^([A-Za-z\-]+)/);i&&t.add(i[1])}}),Array.from(t)},[p]),tt=(0,i.useMemo)(()=>({all:"All Time",today:"Today",week:"This Week",month:"This Month",year:"This Year"})[B.period]||"All Time",[B.period]),te=(0,i.useMemo)(()=>{let t=p,e=function(t){let e=S(),i=new Date(e);switch(t){case"today":return i.setHours(0,0,0,0),{start:i,end:e};case"week":{let t=e.getDay();return i.setDate(e.getDate()-t),i.setHours(0,0,0,0),{start:i,end:e}}case"month":return i.setDate(1),i.setHours(0,0,0,0),{start:i,end:e};case"year":return i.setMonth(0,1),i.setHours(0,0,0,0),{start:i,end:e};default:return null}}(B.period);if(e&&(t=t.filter(t=>{if(!t.invoice_date)return!1;let i=new Date(t.invoice_date);return i>=e.start&&i<=e.end})),"all"!==B.status&&(t="overdue"===B.status?t.filter(D):t.filter(t=>t.status===B.status)),"all"!==B.prefix&&(t=t.filter(t=>t.invoice_number?.startsWith(B.prefix))),"all"!==B.creator&&(t=t.filter(t=>String(t.creator?.id)===String(B.creator))),B.search){let e=B.search.toLowerCase();t=t.filter(t=>t.invoice_number?.toLowerCase().includes(e)||t.customer?.name?.toLowerCase().includes(e))}return t},[p,B]),ti=(0,i.useMemo)(()=>{let t,e,i,a,o;return t=te.length,e=te.reduce((t,e)=>t+(parseFloat(e.total_amount)||0),0),i=te.reduce((t,e)=>t+T(e),0),a=te.filter(D).length,o=te.filter(t=>"paid"===t.status).length,{total:t,totalAmt:e,totalPaid:i,totalBalance:e-i,overdueCount:a,paidCount:o,draftCount:te.filter(t=>"draft"===t.status).length,sentCount:te.filter(t=>"sent"===t.status).length}},[te]);return m?(0,e.jsxs)("div",{className:"page-content",children:[(0,e.jsx)("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:400},children:(0,e.jsxs)("div",{style:{textAlign:"center"},children:[(0,e.jsx)("div",{style:{width:40,height:40,border:"3px solid #f3f4f6",borderTopColor:"#0f3a6b",borderRadius:"50%",animation:"spin 0.8s linear infinite",margin:"0 auto 16px"}}),(0,e.jsx)("p",{style:{color:"var(--muted)"},children:"Loading invoices..."})]})}),(0,e.jsx)("style",{children:"@keyframes spin{to{transform:rotate(360deg)}}"})]}):(0,e.jsxs)("div",{className:"page-content",children:[(0,e.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:10},children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{style:{fontWeight:800,fontSize:22,color:"var(--text)"},children:"Invoices"}),(0,e.jsx)("p",{style:{fontSize:12,color:"var(--muted)",marginTop:2},children:"Manage and track all your invoices"})]}),(0,e.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,e.jsxs)("button",{className:"btn btn-outline btn-sm",onClick:Q,style:{display:"flex",alignItems:"center",gap:5},children:[(0,e.jsx)(b.RefreshCw,{size:13}),"Refresh"]}),(0,e.jsxs)(k.default,{href:"/dashboard/create/invoice",className:"btn btn-brand btn-sm",style:{textDecoration:"none",display:"flex",alignItems:"center",gap:5},children:[(0,e.jsx)(o.Plus,{size:14}),"Create Invoice"]})]})]}),(0,e.jsx)(O,{stats:ti,periodLabel:tt}),(0,e.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:20},children:[(0,e.jsx)(W,{label:"Total Invoices",value:ti.total,icon:u.Receipt,accent:"#0f3a6b"}),(0,e.jsx)(W,{label:"Total Amount",value:I(ti.totalAmt),icon:v.IndianRupee,accent:"#f59e0b",color:"#f59e0b"}),(0,e.jsx)(W,{label:"Amount Paid",value:I(ti.totalPaid),icon:c.CheckCircle,accent:"#059669",color:"#059669"}),(0,e.jsx)(W,{label:"Balance Due",value:I(ti.totalBalance),icon:y.AlertTriangle,accent:ti.totalBalance>0?"#dc2626":"#059669",color:ti.totalBalance>0?"#dc2626":"#059669"}),(0,e.jsx)(W,{label:"Overdue",value:ti.overdueCount,icon:x.AlertCircle,accent:"#dc2626",color:"#dc2626",sub:`${ti.paidCount} paid \xb7 ${ti.sentCount} sent`})]}),(0,e.jsx)(N,{filters:B,setFilters:R,creators:Z,prefixes:K}),(0,e.jsxs)("div",{className:"card",children:[(0,e.jsx)("div",{style:{padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:(0,e.jsxs)("span",{style:{fontSize:13,fontWeight:700,color:"var(--text)"},children:[te.length," invoice",1!==te.length?"s":"","all"!==B.period&&(0,e.jsxs)("span",{style:{fontSize:11,fontWeight:400,color:"var(--muted)",marginLeft:6},children:["· ",tt]})]})}),0===te.length?(0,e.jsxs)("div",{style:{padding:"50px 32px",textAlign:"center"},children:[(0,e.jsx)(r.FileText,{size:48,color:"var(--muted)",style:{margin:"0 auto 16px"}}),(0,e.jsx)("h2",{style:{fontWeight:700,fontSize:18,marginBottom:8},children:"No Invoices Found"}),(0,e.jsx)("p",{style:{fontSize:13,color:"var(--muted)",marginBottom:20},children:B.search?"Try a different search term":"Adjust the filters or create a new invoice"}),!B.search&&(0,e.jsxs)(k.default,{href:"/dashboard/create/invoice",className:"btn btn-brand btn-sm",style:{textDecoration:"none"},children:[(0,e.jsx)(o.Plus,{size:14}),"Create Invoice"]})]}):(0,e.jsx)("div",{style:{overflowX:"auto"},children:(0,e.jsxs)("table",{className:"tbl",children:[(0,e.jsx)("thead",{children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{children:"Invoice #"}),(0,e.jsx)("th",{children:"Customer"}),(0,e.jsx)("th",{children:"Date"}),(0,e.jsx)("th",{children:"Due Date"}),(0,e.jsx)("th",{children:"Amount"}),(0,e.jsx)("th",{children:"Paid"}),(0,e.jsx)("th",{children:"Balance"}),(0,e.jsx)("th",{children:"Status"}),(0,e.jsx)("th",{children:"Created By"}),(0,e.jsx)("th",{children:"Actions"})]})}),(0,e.jsx)("tbody",{children:te.map(i=>{let a=parseFloat(i.total_amount)||0,o=T(i),d=a-o,l=D(i),r="draft"===i.status;return(0,e.jsxs)("tr",{style:{background:l?"#fef2f2":"transparent"},children:[(0,e.jsx)("td",{style:{fontWeight:600,color:"var(--brand)"},children:i.invoice_number}),(0,e.jsxs)("td",{children:[(0,e.jsx)("div",{style:{fontWeight:500},children:i.customer?.name||"—"}),(0,e.jsx)("div",{style:{fontSize:10,color:"var(--muted)"},children:i.customer?.mobile})]}),(0,e.jsx)("td",{style:{fontSize:12,color:"var(--muted)"},children:$(i.invoice_date)}),(0,e.jsxs)("td",{style:{fontSize:12,color:l?"#dc2626":"var(--muted)",fontWeight:l?600:400},children:[$(i.due_date),l&&(0,e.jsx)("span",{style:{fontSize:10,marginLeft:4},children:"(Overdue)"})]}),(0,e.jsx)("td",{style:{fontWeight:600},children:I(a)}),(0,e.jsx)("td",{style:{fontWeight:600,color:"#059669"},children:I(o)}),(0,e.jsx)("td",{style:{fontWeight:600,color:d>0?"#dc2626":"#059669"},children:I(d)}),(0,e.jsx)("td",{children:(0,e.jsx)(A,{status:i.status,onClick:()=>{J(i),Y(!0)}})}),(0,e.jsx)("td",{style:{fontSize:11,color:"var(--muted)"},children:(0,e.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,e.jsx)(h.User,{size:10}),i.creator?.name||"—"]})}),(0,e.jsx)("td",{children:(0,e.jsxs)("div",{style:{display:"flex",gap:4,alignItems:"center"},children:[(0,e.jsx)("button",{className:"btn-icon",onClick:()=>{J(i),G(!0)},title:"View Details",children:(0,e.jsx)(s.Eye,{size:14})}),(0,e.jsx)("button",{className:"btn-icon",onClick:()=>{J(i),_(!0)},title:"Download PDF",style:{color:"var(--brand)"},children:(0,e.jsx)(n.Download,{size:14})}),(0,e.jsx)("button",{className:"btn-icon",onClick:()=>t.push(`/dashboard/create/invoice?id=${i.id}`),title:r?"Edit Invoice":"Only draft invoices can be edited",disabled:!r,style:{color:r?"var(--brand)":"var(--muted)",opacity:r?1:.4,cursor:r?"pointer":"not-allowed"},children:(0,e.jsx)(j.Pencil,{size:14})}),(0,e.jsx)("button",{className:"btn-icon",onClick:()=>{J(i),V(!0)},title:r?"Delete Invoice":"Only draft invoices can be deleted",disabled:!r,style:{color:r?"#dc2626":"var(--muted)",opacity:r?1:.4,cursor:r?"pointer":"not-allowed"},children:(0,e.jsx)(w.Trash2,{size:14})})]})})]},i.id)})}),(0,e.jsx)("tfoot",{children:(0,e.jsxs)("tr",{style:{background:"var(--bg)",fontWeight:700,borderTop:"2px solid var(--border)"},children:[(0,e.jsxs)("td",{colSpan:4,style:{padding:"10px 12px",fontSize:12,color:"var(--muted)"},children:["Totals — ",te.length," invoices"]}),(0,e.jsx)("td",{style:{padding:"10px 4px",color:"#f59e0b"},children:I(ti.totalAmt)}),(0,e.jsx)("td",{style:{padding:"10px 4px",color:"#059669"},children:I(ti.totalPaid)}),(0,e.jsx)("td",{style:{padding:"10px 4px",color:ti.totalBalance>0?"#dc2626":"#059669"},children:I(ti.totalBalance)}),(0,e.jsx)("td",{colSpan:3})]})})]})})]}),(0,e.jsx)(M,{open:F,onClose:()=>{_(!1),J(null)},invoice:X,toast:l}),(0,e.jsx)(E,{open:P,onClose:()=>{Y(!1),J(null)},invoice:X,onUpdate:Q,toast:l}),(0,e.jsx)(L,{open:U,onClose:()=>{G(!1),J(null)},invoice:X}),(0,e.jsx)(H,{open:q,onClose:()=>{V(!1),J(null)},invoice:X,onDeleted:Q,toast:l}),(0,e.jsx)("style",{children:"@keyframes spin{to{transform:rotate(360deg)}}"})]})}])}]);