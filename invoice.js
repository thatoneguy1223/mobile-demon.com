const tableBody = document.getElementById('lineItemsTable');
const addItemBtn = document.getElementById('addItemBtn');
const downloadPdfBtn = document.getElementById('downloadPdfBtn');
const taxRateInput = document.getElementById('taxRate');
const cashBtn = document.getElementById('cashBtn');
const cardBtn = document.getElementById('cardBtn');
const clearBtn = document.getElementById('clearBtn');
const currencySelect = document.getElementById('currency');

let paymentMethod = '';

// Function to calculate all totals
function calculateTotals() {
    let subtotal = 0;
    const rows = tableBody.querySelectorAll('.line-item-row');
    const currencySymbol = currencySelect.value;

    rows.forEach(row => {
        const qty = parseFloat(row.querySelector('.qty').value) || 0;
        const price = parseFloat(row.querySelector('.price').value) || 0;
        const total = qty * price;
        row.querySelector('.total-cell span').textContent = `${currencySymbol}${total.toFixed(2)}`;
        subtotal += total;
    });

    const taxRate = parseFloat(taxRateInput.value) || 0;
    const taxAmount = subtotal * (taxRate / 100);
    const grandTotal = subtotal + taxAmount;

    document.getElementById('subtotal').textContent = `${currencySymbol}${subtotal.toFixed(2)}`;
    document.getElementById('taxAmount').textContent = `${currencySymbol}${taxAmount.toFixed(2)}`;
    document.getElementById('grandTotal').textContent = `${currencySymbol}${grandTotal.toFixed(2)}`;
}

// Function to add a new line item row
function addRow() {
    const newRow = document.createElement('tr');
    newRow.classList.add('line-item-row');
    newRow.innerHTML = `
        <td class="py-3 px-2">
            <input type="text" class="invoice-input w-full description-input" placeholder="Item description">
        </td>
        <td class="py-3 px-2">
            <input type="number" value="1" min="0" class="qty invoice-input w-full text-center">
        </td>
        <td class="py-3 px-2">
            <input type="number" value="0.00" min="0" step="0.01" class="price invoice-input w-full text-right">
        </td>
        <td class="py-3 px-2 text-right total-cell">
            <span>$0.00</span>
        </td>
        <td class="py-3 px-2 text-center remove-column">
            <button type="button" class="remove-btn text-red-500 hover:text-red-700 transition-colors text-xl font-bold">&times;</button>
        </td>
    `;
    tableBody.appendChild(newRow);
    addEventListenersToRow(newRow);
    calculateTotals();
}

// Function to set up event listeners for a new row
function addEventListenersToRow(row) {
    const qtyInput = row.querySelector('.qty');
    const priceInput = row.querySelector('.price');
    const removeBtn = row.querySelector('.remove-btn');

    qtyInput.addEventListener('input', calculateTotals);
    priceInput.addEventListener('input', calculateTotals);
    removeBtn.addEventListener('click', () => {
        row.remove();
        calculateTotals();
    });
}

// Reset all fields to their default state
function clearInvoice() {
    document.getElementById('invoiceNumber').value = '';
    document.getElementById('invoiceDate').value = '';
    document.getElementById('dueDate').value = '';
    document.getElementById('clientName').value = '';
    document.getElementById('clientAddress').value = '';
    document.getElementById('clientEmail').value = '';
    document.getElementById('notes').value = '';
    taxRateInput.value = 10;
    currencySelect.value = '$';
    tableBody.innerHTML = `
        <tr class="line-item-row">
            <td class="py-3 px-2">
                <input type="text" class="invoice-input w-full description-input" placeholder="Item description">
            </td>
            <td class="py-3 px-2">
                <input type="number" value="1" min="0" class="qty invoice-input w-full text-center">
            </td>
            <td class="py-3 px-2">
                <input type="number" value="0.00" min="0" step="0.01" class="price invoice-input w-full text-right">
            </td>
            <td class="py-3 px-2 text-right total-cell">
                <span>$0.00</span>
            </td>
            <td class="py-3 px-2 text-center remove-column">
                <button type="button" class="remove-btn text-red-500 hover:text-red-700 transition-colors text-xl font-bold">&times;</button>
            </td>
        </tr>
    `;
    paymentMethod = '';
    cashBtn.classList.remove('btn-selected');
    cardBtn.classList.remove('btn-selected');
    addEventListenersToRow(document.querySelector('.line-item-row'));
    calculateTotals();
}

// Initial setup for the default row
addEventListenersToRow(document.querySelector('.line-item-row'));

// Event listeners for buttons and inputs
addItemBtn.addEventListener('click', addRow);
clearBtn.addEventListener('click', clearInvoice);
taxRateInput.addEventListener('input', calculateTotals);
currencySelect.addEventListener('change', calculateTotals);
document.querySelectorAll('.invoice-input').forEach(input => {
    input.addEventListener('input', calculateTotals);
});

cashBtn.addEventListener('click', () => {
    paymentMethod = 'Cash';
    cashBtn.classList.add('btn-selected');
    cardBtn.classList.remove('btn-selected');
});

cardBtn.addEventListener('click', () => {
    paymentMethod = 'Card';
    cardBtn.classList.add('btn-selected');
    cashBtn.classList.remove('btn-selected');
});

downloadPdfBtn.addEventListener('click', async () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const margin = 20;

    // Define the invoice sections as HTML strings
    const invoiceData = {
        companyName: document.getElementById('companyName').value,
        companyEmail: document.getElementById('companyEmail').value,
        companyPhone: document.getElementById('companyPhone').value,
        invoiceNumber: document.getElementById('invoiceNumber').value,
        invoiceDate: document.getElementById('invoiceDate').value,
        dueDate: document.getElementById('dueDate').value,
        clientName: document.getElementById('clientName').value,
        clientAddress: document.getElementById('clientAddress').value,
        clientEmail: document.getElementById('clientEmail').value,
        notes: document.getElementById('notes').value,
        subtotal: document.getElementById('subtotal').textContent,
        taxRate: taxRateInput.value,
        taxAmount: document.getElementById('taxAmount').textContent,
        grandTotal: document.getElementById('grandTotal').textContent,
        currencySymbol: currencySelect.value,
        paymentMethod: paymentMethod
    };

    const lineItems = Array.from(document.querySelectorAll('.line-item-row')).map(row => {
        return {
            description: row.querySelector('.description-input').value,
            qty: row.querySelector('.qty').value,
            price: parseFloat(row.querySelector('.price').value).toFixed(2),
            total: row.querySelector('.total-cell span').textContent
        };
    });

    // Page 1: Header and Client Info
    doc.setFontSize(24);
    doc.setFont('Inter', 'bold');
    doc.text(invoiceData.companyName, margin, margin);

    doc.setFontSize(10);
    doc.setFont('Inter', 'normal');
    doc.text(invoiceData.companyEmail, margin, margin + 8);
    doc.text(invoiceData.companyPhone, margin, margin + 14);

    doc.setFontSize(36);
    doc.setFont('Inter', 'bold');
    doc.text("INVOICE", doc.internal.pageSize.getWidth() - margin, margin, { align: 'right' });

    doc.setFontSize(10);
    doc.setFont('Inter', 'normal');
    doc.text(`Invoice #: ${invoiceData.invoiceNumber}`, doc.internal.pageSize.getWidth() - margin, margin + 12, { align: 'right' });
    doc.text(`Date: ${invoiceData.invoiceDate}`, doc.internal.pageSize.getWidth() - margin, margin + 18, { align: 'right' });
    doc.text(`Due Date: ${invoiceData.dueDate}`, doc.internal.pageSize.getWidth() - margin, margin + 24, { align: 'right' });

    doc.setDrawColor(229, 231, 235);
    doc.line(margin, margin + 35, doc.internal.pageSize.getWidth() - margin, margin + 35);

    doc.setFontSize(12);
    doc.setFont('Inter', 'bold');
    doc.text('Bill To', margin, margin + 45);
    doc.setFont('Inter', 'normal');
    doc.text(invoiceData.clientName, margin, margin + 52);
    doc.text(invoiceData.clientAddress, margin, margin + 58);
    doc.text(invoiceData.clientEmail, margin, margin + 64);

    // AutoTable for Line Items
    const tableHeaders = [['Description', 'Qty', 'Price', 'Total']];
    const tableData = lineItems.map(item => [
        item.description,
        item.qty,
        `${invoiceData.currencySymbol}${item.price}`,
        item.total
    ]);

    doc.autoTable({
        startY: margin + 80,
        head: tableHeaders,
        body: tableData,
        theme: 'striped',
        headStyles: {
            fillColor: [243, 244, 246],
            textColor: [75, 85, 99],
            fontSize: 10
        },
        styles: {
            cellPadding: 3,
            fontSize: 10
        },
        columnStyles: {
            0: { cellWidth: 80 },
            1: { cellWidth: 20, halign: 'center' },
            2: { cellWidth: 30, halign: 'right' },
            3: { cellWidth: 30, halign: 'right' }
        },
        margin: { top: margin, bottom: margin, left: margin, right: margin }
    });

    let finalY = doc.autoTable.previous.finalY;

    // Totals, Notes, and Signature
    const totalsContent = [
        `Subtotal: ${invoiceData.subtotal}`,
        `Tax Rate (%): ${invoiceData.taxRate}`,
        `Tax Amount: ${invoiceData.taxAmount}`
    ];

    if (invoiceData.paymentMethod) {
        totalsContent.push(`Payment Method: ${invoiceData.paymentMethod}`);
    }

    totalsContent.push(`Grand Total: ${invoiceData.grandTotal}`);

    const notesHeight = 50; // Estimate space for notes
    const totalsHeight = totalsContent.length * 7 + 20; // Estimate space for totals and thank you message
    const availableSpace = doc.internal.pageSize.getHeight() - finalY - margin;

    // If there's not enough space for notes, totals, and signature, add a new page
    if (availableSpace < notesHeight + totalsHeight) {
        doc.addPage();
        finalY = margin;
    }

    // Print Notes
    doc.setFontSize(12);
    doc.setFont('Inter', 'bold');
    doc.text('Notes', margin, finalY + 20);
    doc.setFont('Inter', 'normal');
    doc.text(doc.splitTextToSize(invoiceData.notes, doc.internal.pageSize.getWidth() / 2 - margin * 2), margin, finalY + 26);

    // Print Totals
    doc.setFontSize(10);
    doc.setFont('Inter', 'normal');
    let totalsY = finalY + 20;
    for(let i = 0; i < totalsContent.length; i++) {
        doc.text(totalsContent[i], doc.internal.pageSize.getWidth() - margin, totalsY, { align: 'right' });
        totalsY += 7;
    }

    doc.setLineWidth(0.5);
    doc.line(doc.internal.pageSize.getWidth() - margin - 50, totalsY - 2, doc.internal.pageSize.getWidth() - margin, totalsY - 2);

    doc.setFontSize(14);
    doc.setFont('Inter', 'bold');
    doc.text(`Grand Total: ${invoiceData.grandTotal}`, doc.internal.pageSize.getWidth() - margin, totalsY + 8, { align: 'right' });

    doc.setFontSize(12);
    doc.setFont('Inter', 'normal');
    doc.text('Thank you for your business!', doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - margin - 20, { align: 'center' });

    doc.save('invoice.pdf');
});

// Initial calculation on page load
calculateTotals();
