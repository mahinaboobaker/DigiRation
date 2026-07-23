export const downloadRationCardPDF = (cardData, familyMembers) => {
  window.print();
};

export const downloadTransactionReceiptPDF = (txn) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download transaction receipt');
    return;
  }
  
  const content = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>DigiRation Receipt - ${txn.transactionId}</title>
      <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; padding: 20px; color: #1e293b; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; }
        .header { text-align: center; border-bottom: 2px solid #006B3F; padding-bottom: 15px; margin-bottom: 20px; }
        .title { color: #006B3F; font-size: 24px; font-weight: bold; margin: 0; }
        .subtitle { color: #64748b; font-size: 13px; margin-top: 4px; }
        .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; font-size: 14px; background: #f8fafc; padding: 12px; border-radius: 6px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px; }
        th { background: #0F2C59; color: white; padding: 8px; text-align: left; }
        td { padding: 8px; border-bottom: 1px solid #e2e8f0; }
        .total-row { font-weight: bold; font-size: 16px; background: #ecfdf5; }
        .footer { text-align: center; font-size: 12px; color: #94a3b8; margin-top: 30px; border-top: 1px dashed #cbd5e1; padding-top: 10px; }
        .stamp { font-size: 11px; font-weight: bold; color: #006B3F; border: 2px solid #006B3F; display: inline-block; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1 class="title">DigiRation Public Distribution System</h1>
        <div class="subtitle">Department of Civil Supplies & Consumer Affairs</div>
        <div style="margin-top: 10px;"><span class="stamp">OFFICIAL PDS RECEIPT</span></div>
      </div>

      <div class="details-grid">
        <div><strong>Receipt ID:</strong> ${txn.transactionId}</div>
        <div><strong>Date:</strong> ${new Date(txn.createdAt || Date.now()).toLocaleDateString()}</div>
        <div><strong>Card Number:</strong> ${txn.rationCardNo}</div>
        <div><strong>Card Category:</strong> ${txn.cardCategory}</div>
        <div><strong>Shop FPS No:</strong> ${txn.shopId}</div>
        <div><strong>Claimed By:</strong> ${txn.claimedBy}</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Commodity</th>
            <th>Quantity</th>
            <th>Rate / Unit</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${txn.items.map(item => `
            <tr>
              <td>${item.commodity}</td>
              <td>${item.quantityKg} ${item.commodity.toLowerCase().includes('kerosene') ? 'L' : 'kg'}</td>
              <td>₹ ${item.ratePerKg}</td>
              <td>₹ ${item.subtotal.toFixed(2)}</td>
            </tr>
          `).join('')}
          <tr class="total-row">
            <td colspan="3" style="text-align: right;">Total Subsidy Amount:</td>
            <td>₹ ${txn.totalAmount.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      <div class="footer">
        <p>Verified electronically via DigiRation QR & Aadhaar Token.</p>
        <p>Helpline: 1967 (Toll-Free) | www.digiration.gov.in</p>
      </div>
      <script>window.onload = function() { window.print(); }</script>
    </body>
    </html>
  `;

  printWindow.document.write(content);
  printWindow.document.close();
};
