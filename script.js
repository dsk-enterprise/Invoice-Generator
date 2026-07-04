const businessName = document.getElementById("businessName");
const businessEmail = document.getElementById("businessEmail");
const businessAddress = document.getElementById("businessAddress");

const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerAddress = document.getElementById("customerAddress");

const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");
const taxRate = document.getElementById("taxRate");

const itemName = document.getElementById("itemName");
const itemQuantity = document.getElementById("itemQuantity");
const itemPrice = document.getElementById("itemPrice");

const addItemBtn = document.getElementById("addItemBtn");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");

const itemsList = document.getElementById("itemsList");
const message = document.getElementById("message");

const previewBusinessName = document.getElementById("previewBusinessName");
const previewBusinessEmail = document.getElementById("previewBusinessEmail");
const previewBusinessAddress = document.getElementById("previewBusinessAddress");

const previewCustomerName = document.getElementById("previewCustomerName");
const previewCustomerEmail = document.getElementById("previewCustomerEmail");
const previewCustomerAddress = document.getElementById("previewCustomerAddress");

const previewInvoiceNumber = document.getElementById("previewInvoiceNumber");
const previewInvoiceDate = document.getElementById("previewInvoiceDate");

const previewItems = document.getElementById("previewItems");
const previewSubtotal = document.getElementById("previewSubtotal");
const previewTax = document.getElementById("previewTax");
const previewTotal = document.getElementById("previewTotal");

const invoicePreview = document.getElementById("invoicePreview");

let invoiceItems = [];

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message";

  if (type === "success") {
    message.classList.add("success");
  }
}

function clearAllSavedData() {
  localStorage.removeItem("invoiceGeneratorData");

  const fields = document.querySelectorAll("input, textarea");

  fields.forEach(function(field) {
    field.value = "";
    field.removeAttribute("placeholder");
    field.setAttribute("autocomplete", "off");
  });
}

function clearItemInputs() {
  itemName.value = "";
  itemQuantity.value = "";
  itemPrice.value = "";
}

function renderItemsList() {
  itemsList.innerHTML = "";

  invoiceItems.forEach(function(item, index) {
    const itemTotal = item.quantity * item.price;

    const itemCard = document.createElement("div");
    itemCard.className = "item-card";

    itemCard.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>Qty: ${item.quantity} × ${formatMoney(item.price)} = ${formatMoney(itemTotal)}</span>
      </div>
      <button type="button" class="remove-btn" onclick="removeItem(${index})">Remove</button>
    `;

    itemsList.appendChild(itemCard);
  });
}

function renderInvoicePreview() {
  previewBusinessName.textContent = businessName.value || "Business Name";
  previewBusinessEmail.textContent = businessEmail.value || "Email";
  previewBusinessAddress.textContent = businessAddress.value || "Address";

  previewCustomerName.textContent = customerName.value || "Customer Name";
  previewCustomerEmail.textContent = customerEmail.value || "Email";
  previewCustomerAddress.textContent = customerAddress.value || "Address";

  previewInvoiceNumber.textContent = invoiceNumber.value || "Invoice Number";
  previewInvoiceDate.textContent = invoiceDate.value || "Date";

  previewItems.innerHTML = "";

  let subtotal = 0;

  if (invoiceItems.length === 0) {
    previewItems.innerHTML = `
      <tr>
        <td>No items added</td>
        <td>-</td>
        <td>$0.00</td>
        <td>$0.00</td>
      </tr>
    `;
  } else {
    invoiceItems.forEach(function(item) {
      const itemTotal = item.quantity * item.price;
      subtotal += itemTotal;

      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>${formatMoney(item.price)}</td>
        <td>${formatMoney(itemTotal)}</td>
      `;

      previewItems.appendChild(row);
    });
  }

  const taxPercent = Number(taxRate.value) || 0;
  const taxAmount = subtotal * (taxPercent / 100);
  const total = subtotal + taxAmount;

  previewSubtotal.textContent = formatMoney(subtotal);
  previewTax.textContent = formatMoney(taxAmount);
  previewTotal.textContent = formatMoney(total);
}

function addItem() {
  const name = itemName.value.trim();
  const quantity = Number(itemQuantity.value);
  const price = Number(itemPrice.value);

  if (name === "") {
    showMessage("Please enter an item description.", "error");
    return;
  }

  if (quantity <= 0 || isNaN(quantity)) {
    showMessage("Please enter a valid quantity.", "error");
    return;
  }

  if (price < 0 || isNaN(price)) {
    showMessage("Please enter a valid price.", "error");
    return;
  }

  invoiceItems.push({
    name: name,
    quantity: quantity,
    price: price
  });

  clearItemInputs();
  renderItemsList();
  renderInvoicePreview();
  showMessage("Item added successfully.", "success");
}

function removeItem(index) {
  invoiceItems.splice(index, 1);
  renderItemsList();
  renderInvoicePreview();
  showMessage("Item removed.", "success");
}

function validateInvoice() {
  if (businessName.value.trim() === "") {
    showMessage("Please enter your business name.", "error");
    return false;
  }

  if (businessEmail.value.trim() === "") {
    showMessage("Please enter your business email.", "error");
    return false;
  }

  if (customerName.value.trim() === "") {
    showMessage("Please enter the customer name.", "error");
    return false;
  }

  if (customerEmail.value.trim() === "") {
    showMessage("Please enter the customer email.", "error");
    return false;
  }

  if (invoiceNumber.value.trim() === "") {
    showMessage("Please enter an invoice number.", "error");
    return false;
  }

  if (invoiceDate.value === "") {
    showMessage("Please select an invoice date.", "error");
    return false;
  }

  if (invoiceItems.length === 0) {
    showMessage("Please add at least one invoice item.", "error");
    return false;
  }

  return true;
}

function generateInvoice() {
  if (!validateInvoice()) {
    return;
  }

  renderInvoicePreview();
  showMessage("Invoice generated successfully.", "success");
}

function resetInvoice() {
  clearAllSavedData();
  invoiceItems = [];
  renderItemsList();
  renderInvoicePreview();
  showMessage("Invoice reset.", "success");
}

function printInvoice() {
  if (!validateInvoice()) {
    return;
  }

  renderInvoicePreview();
  window.print();
}

function downloadPDF() {
  if (!validateInvoice()) {
    return;
  }

  renderInvoicePreview();

  const fileName = invoiceNumber.value.trim() || "invoice";

  const options = {
    margin: 0.4,
    filename: `${fileName}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
  };

  html2pdf().set(options).from(invoicePreview).save();

  showMessage("PDF downloaded successfully.", "success");
}

addItemBtn.addEventListener("click", addItem);
generateBtn.addEventListener("click", generateInvoice);
resetBtn.addEventListener("click", resetInvoice);
printBtn.addEventListener("click", printInvoice);
downloadBtn.addEventListener("click", downloadPDF);

[
  businessName,
  businessEmail,
  businessAddress,
  customerName,
  customerEmail,
  customerAddress,
  invoiceNumber,
  invoiceDate,
  taxRate,
  itemName,
  itemQuantity,
  itemPrice
].forEach(function(input) {
  input.addEventListener("input", renderInvoicePreview);
});

clearAllSavedData();
renderItemsList();
renderInvoicePreview();