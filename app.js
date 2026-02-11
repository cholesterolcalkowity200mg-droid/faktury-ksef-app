const STORAGE = {
  invoices: "ksef-issued-invoices-v3",
  costInvoices: "ksef-cost-invoices-v2",
  buyers: "ksef-buyers-v3",
  sellers: "ksef-sellers-v1",
  activeSellerId: "ksef-active-seller-id-v1",
  itemPresets: "ksef-item-presets-v2",
  legacyInvoices: "ksef-issued-invoices-v2",
  legacyBuyers: "ksef-buyers-v2",
};

const MONTHS_PL = [
  "styczeń",
  "luty",
  "marzec",
  "kwiecień",
  "maj",
  "czerwiec",
  "lipiec",
  "sierpień",
  "wrzesień",
  "październik",
  "listopad",
  "grudzień",
];

const defaultSellers = [
  {
    id: createId(),
    name: "Wizyty i świadczenia usług medycznych Jakub Łyczba",
    nip: "7123427521",
    regon: "",
    address: "al. Kompozytorów Polskich 5/84, 20-848 Lublin",
    bank: "",
    email: "",
  },
];

const defaultBuyers = [
  {
    name: "Samodzielny Publiczny Zakład Opieki Zdrowotnej w Nałęczowie",
    nip: "7162348501",
    regon: "",
    address: "ul. Kolejowa 7, 24-150 Nałęczów",
  },
  {
    name: "Samodzielny Publiczny Zakład Opieki Zdrowotnej w Puławach",
    nip: "7162238942",
    regon: "",
    address: "24-100 Puławy (uzupełnij ulicę)",
  },
  {
    name: "Wojewódzki Ośrodek Medycyny Pracy Centrum Profilaktyczno-Lecznicze w Lublinie",
    nip: "",
    regon: "",
    address: "ul. Nałęczowska 27, 20-701 Lublin",
  },
  {
    name: 'NZOZ "Specjalistyka Czechów"',
    nip: "7122896828",
    regon: "",
    address: "al. Kompozytorów Polskich 8, 20-848 Lublin",
  },
  {
    name: "ENEL-MED",
    nip: "",
    regon: "",
    address: "(uzupełnij adres nabywcy)",
  },
];

const defaultItemPresets = [
  "Wizyty i świadczenia usług medycznych",
  "Udzielanie świadczeń medycznych",
  "Usługi medyczne - miesiąc rozliczeniowy",
];

const statusOrder = ["DO_WYSYLKI", "WYSLANA", "UPO"];

const dom = {
  form: document.getElementById("invoiceForm"),
  issueDateInput: document.getElementById("issueDate"),
  serviceEndDateInput: document.getElementById("serviceEndDate"),
  dueDateInput: document.getElementById("dueDate"),
  invoiceNumberInput: document.getElementById("invoiceNumber"),
  ksefStatusInput: document.getElementById("ksefStatus"),
  sellerSearchInput: document.getElementById("sellerSearch"),
  sellerSuggestions: document.getElementById("sellerSuggestions"),
  activeSellerInfo: document.getElementById("activeSellerInfo"),

  buyerSearchInput: document.getElementById("buyerSearch"),
  buyerSuggestions: document.getElementById("buyerSuggestions"),
  buyerNameInput: document.getElementById("buyerName"),
  buyerNipInput: document.getElementById("buyerNip"),
  buyerRegonInput: document.getElementById("buyerRegon"),
  buyerAddressInput: document.getElementById("buyerAddress"),

  itemNameInput: document.getElementById("itemName"),
  qtyInput: document.getElementById("quantity"),
  unitNetInput: document.getElementById("unitNet"),
  vatTypeInput: document.getElementById("vatType"),
  currencyInput: document.getElementById("currency"),
  noteInput: document.getElementById("invoiceNote"),

  sumNet: document.getElementById("sumNet"),
  sumVat: document.getElementById("sumVat"),
  sumGross: document.getElementById("sumGross"),

  invoiceGroups: document.getElementById("invoiceGroups"),
  summaryCards: document.getElementById("summaryCards"),
  issuedMonthFilter: document.getElementById("issuedMonthFilter"),
  issuedTextFilter: document.getElementById("issuedTextFilter"),

  previewDialog: document.getElementById("previewDialog"),
  previewContent: document.getElementById("previewContent"),
  printPreviewBtn: document.getElementById("printPreviewBtn"),

  groupTemplate: document.getElementById("groupTemplate"),
  invoiceItemTemplate: document.getElementById("invoiceItemTemplate"),
  costItemTemplate: document.getElementById("costItemTemplate"),
  costPdfItemTemplate: document.getElementById("costPdfItemTemplate"),
  itemPresets: document.getElementById("itemPresets"),

  issuedTabBtn: document.getElementById("issuedTabBtn"),
  costTabBtn: document.getElementById("costTabBtn"),
  issuedView: document.getElementById("issuedView"),
  costView: document.getElementById("costView"),

  costForm: document.getElementById("costForm"),
  costNumber: document.getElementById("costNumber"),
  costSupplier: document.getElementById("costSupplier"),
  costSupplierNip: document.getElementById("costSupplierNip"),
  costIssueDate: document.getElementById("costIssueDate"),
  costDueDate: document.getElementById("costDueDate"),
  costNet: document.getElementById("costNet"),
  costVatRate: document.getElementById("costVatRate"),
  costStatus: document.getElementById("costStatus"),
  costCategory: document.getElementById("costCategory"),
  costGroups: document.getElementById("costGroups"),

  costPdfInput: document.getElementById("costPdfInput"),
  costPdfMonth: document.getElementById("costPdfMonth"),
  addCostPdfBtn: document.getElementById("addCostPdfBtn"),
  downloadAllCostPdfsBtn: document.getElementById("downloadAllCostPdfsBtn"),
  costPdfGroups: document.getElementById("costPdfGroups"),

  sellersPanelSearch: document.getElementById("sellersPanelSearch"),
  sellersList: document.getElementById("sellersList"),
  sellerForm: document.getElementById("sellerForm"),
  sellerEditId: document.getElementById("sellerEditId"),
  sellerName: document.getElementById("sellerName"),
  sellerNip: document.getElementById("sellerNip"),
  sellerRegon: document.getElementById("sellerRegon"),
  sellerAddress: document.getElementById("sellerAddress"),
  sellerBank: document.getElementById("sellerBank"),
  sellerEmail: document.getElementById("sellerEmail"),

  buyersPanelSearch: document.getElementById("buyersPanelSearch"),
  buyersList: document.getElementById("buyersList"),

  newInvoiceBtn: document.getElementById("newInvoiceBtn"),
  copyLastInvoiceBtn: document.getElementById("copyLastInvoiceBtn"),
  loadLastForBuyerBtn: document.getElementById("loadLastForBuyerBtn"),
  exportKsefBtn: document.getElementById("exportKsefBtn"),
  saveSellerBtn: document.getElementById("saveSellerBtn"),
  saveBuyerFromFormBtn: document.getElementById("saveBuyerFromFormBtn"),
  addBuyerFromFormBtn: document.getElementById("addBuyerFromFormBtn"),
};

let invoices = [];
let costInvoices = [];
let buyers = [];
let sellers = [];
let activeSellerId = "";
let itemPresets = [];
let previewInvoiceId = "";

const costPdfDb = openCostPdfDb();

init();

function init() {
  migrateLegacyData();

  invoices = loadArray(STORAGE.invoices, []);
  costInvoices = loadArray(STORAGE.costInvoices, []);
  buyers = mergeBuyers(defaultBuyers, loadArray(STORAGE.buyers, []));
  sellers = mergeSellers(defaultSellers, loadArray(STORAGE.sellers, []));
  itemPresets = mergePresets(defaultItemPresets, loadArray(STORAGE.itemPresets, []));

  activeSellerId = localStorage.getItem(STORAGE.activeSellerId) || (sellers[0] && sellers[0].id) || "";
  if (!sellers.some((seller) => seller.id === activeSellerId) && sellers[0]) {
    activeSellerId = sellers[0].id;
  }

  saveBuyers();
  saveSellers();
  saveItemPresets();
  saveActiveSeller();

  setInitialInvoiceDates();
  setInitialCostDates();
  setDefaultInvoiceNumber();
  setDefaultCostPdfMonth();
  calculateTotals();
  renderItemPresets();

  bindEvents();
  renderAll();

  registerServiceWorker();
}

function bindEvents() {
  dom.form.addEventListener("submit", onSaveInvoice);
  dom.vatTypeInput.addEventListener("change", calculateTotals);
  dom.qtyInput.addEventListener("input", calculateTotals);
  dom.unitNetInput.addEventListener("input", calculateTotals);

  dom.issueDateInput.addEventListener("change", () => {
    setServiceEndFromIssueDate(dom.issueDateInput.value);
    setDueDateFromIssueDate(dom.issueDateInput.value);
    setDefaultInvoiceNumber();
  });

  dom.sellerSearchInput.addEventListener("input", onSellerSearch);
  dom.sellersPanelSearch.addEventListener("input", renderSellersPanel);

  dom.buyerSearchInput.addEventListener("input", onBuyerSearch);
  dom.buyersPanelSearch.addEventListener("input", renderBuyersPanel);

  dom.newInvoiceBtn.addEventListener("click", resetFormForNewInvoice);
  dom.copyLastInvoiceBtn.addEventListener("click", copyLastInvoiceToForm);
  dom.loadLastForBuyerBtn.addEventListener("click", loadLastInvoiceForBuyer);

  dom.exportKsefBtn.addEventListener("click", exportCurrentToKsefJson);
  dom.saveSellerBtn.addEventListener("click", onSaveSeller);
  dom.saveBuyerFromFormBtn.addEventListener("click", saveBuyerFromForm);
  dom.addBuyerFromFormBtn.addEventListener("click", saveBuyerFromForm);

  dom.issuedMonthFilter.addEventListener("input", renderIssuedGroups);
  dom.issuedTextFilter.addEventListener("input", renderIssuedGroups);

  dom.issuedTabBtn.addEventListener("click", () => activateTab("issued"));
  dom.costTabBtn.addEventListener("click", () => activateTab("cost"));

  dom.costForm.addEventListener("submit", onSaveCostInvoice);

  dom.addCostPdfBtn.addEventListener("click", onAddCostPdfs);
  dom.downloadAllCostPdfsBtn.addEventListener("click", downloadAllCostPdfs);

  dom.printPreviewBtn.addEventListener("click", () => {
    const invoice = invoices.find((entry) => entry.id === previewInvoiceId);
    if (invoice) printInvoice(invoice);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#sellerSearch") && !event.target.closest("#sellerSuggestions")) {
      dom.sellerSuggestions.hidden = true;
    }
    if (!event.target.closest("#buyerSearch") && !event.target.closest("#buyerSuggestions")) {
      dom.buyerSuggestions.hidden = true;
    }
  });
}

function renderAll() {
  renderSummary();
  renderActiveSellerInfo();
  renderIssuedGroups();
  renderCostGroups();
  renderSellersPanel();
  renderBuyersPanel();
  renderCostPdfGroups();
}

function activateTab(name) {
  const isIssued = name === "issued";
  dom.issuedTabBtn.classList.toggle("active", isIssued);
  dom.costTabBtn.classList.toggle("active", !isIssued);
  dom.issuedView.classList.toggle("active", isIssued);
  dom.costView.classList.toggle("active", !isIssued);
}

function migrateLegacyData() {
  const oldInvoices = loadArray(STORAGE.legacyInvoices, []);
  if (oldInvoices.length > 0 && loadArray(STORAGE.invoices, []).length === 0) {
    const migrated = oldInvoices.map((inv) => {
      const seller = normalizeSeller(inv.seller || defaultSellers[0]);
      return {
        ...inv,
        id: inv.id || createId(),
        seller,
        sellerId: inv.sellerId || seller.id,
        ksefStatus: inv.ksefStatus || "DO_WYSYLKI",
        monthGroup: inv.monthGroup || toMonthKey(inv.issueDate),
      };
    });
    saveArray(STORAGE.invoices, migrated);
  }

  const oldBuyers = loadArray(STORAGE.legacyBuyers, []);
  if (oldBuyers.length > 0 && loadArray(STORAGE.buyers, []).length === 0) {
    saveArray(STORAGE.buyers, mergeBuyers(defaultBuyers, oldBuyers));
  }
}

function setInitialInvoiceDates() {
  const today = new Date();
  dom.issueDateInput.value = toDateInput(today);
  setServiceEndFromIssueDate(dom.issueDateInput.value);
  setDueDateFromIssueDate(dom.issueDateInput.value);
  dom.ksefStatusInput.value = "DO_WYSYLKI";
}

function setInitialCostDates() {
  const today = new Date();
  dom.costIssueDate.value = toDateInput(today);
  const due = new Date(today);
  due.setDate(today.getDate() + 14);
  dom.costDueDate.value = toDateInput(due);
}

function setDefaultCostPdfMonth() {
  const today = new Date();
  dom.costPdfMonth.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
}

function setServiceEndFromIssueDate(issueDateStr) {
  if (!issueDateStr) return;
  const issueDate = new Date(issueDateStr);
  const endPrevMonth = new Date(issueDate.getFullYear(), issueDate.getMonth(), 0);
  dom.serviceEndDateInput.value = toDateInput(endPrevMonth);
}

function setDueDateFromIssueDate(issueDateStr) {
  if (!issueDateStr) return;
  const issueDate = new Date(issueDateStr);
  issueDate.setDate(issueDate.getDate() + 14);
  dom.dueDateInput.value = toDateInput(issueDate);
}

function resetFormForNewInvoice() {
  dom.form.reset();
  setInitialInvoiceDates();
  dom.qtyInput.value = "1";
  dom.unitNetInput.value = "0.00";
  dom.vatTypeInput.value = "ZW";
  setDefaultInvoiceNumber();
  calculateTotals();
  renderActiveSellerInfo();
}

function setDefaultInvoiceNumber() {
  const issueDate = dom.issueDateInput.value ? new Date(dom.issueDateInput.value) : new Date();
  const mm = String(issueDate.getMonth() + 1).padStart(2, "0");
  const yyyy = String(issueDate.getFullYear());
  const group = `${mm}.${yyyy}`;
  const seq = String(invoices.filter((inv) => toMonthKey(inv.issueDate) === group).length + 1).padStart(3, "0");
  dom.invoiceNumberInput.value = `FV/${mm}/${yyyy}/${seq}`;
}

function copyLastInvoiceToForm() {
  if (invoices.length === 0) {
    alert("Brak zapisanych faktur do skopiowania.");
    return;
  }

  const last = invoices[0];
  fillBuyerIntoForm(last.buyer || {});

  if (last.sellerId) {
    setActiveSeller(last.sellerId);
  }

  dom.itemNameInput.value = (last.item && last.item.name) || "";
  dom.qtyInput.value = String((last.item && last.item.quantity) || 1);
  dom.unitNetInput.value = String((last.item && last.item.unitNet) || 0);
  dom.vatTypeInput.value = (last.item && last.item.vatType) || "ZW";
  dom.noteInput.value = last.note || "";
  dom.ksefStatusInput.value = "DO_WYSYLKI";
  dom.currencyInput.value = last.currency || "PLN";

  setInitialInvoiceDates();
  setDefaultInvoiceNumber();
  calculateTotals();
}

function loadLastInvoiceForBuyer() {
  const buyerName = dom.buyerNameInput.value.trim().toLowerCase();
  if (!buyerName) {
    alert("Najpierw wskaż nabywcę w formularzu.");
    return;
  }

  const match = invoices.find((invoice) => String(invoice.buyer && invoice.buyer.name || "").trim().toLowerCase() === buyerName);
  if (!match) {
    alert("Brak wcześniejszej faktury dla tego nabywcy.");
    return;
  }

  dom.itemNameInput.value = (match.item && match.item.name) || "";
  dom.qtyInput.value = String((match.item && match.item.quantity) || 1);
  dom.unitNetInput.value = String((match.item && match.item.unitNet) || 0);
  dom.vatTypeInput.value = (match.item && match.item.vatType) || "ZW";
  dom.noteInput.value = match.note || "";
  calculateTotals();
}

function calculateTotals() {
  const qty = toNumber(dom.qtyInput.value);
  const unitNet = toNumber(dom.unitNetInput.value);
  const vatType = dom.vatTypeInput.value;
  const vatRate = vatType === "ZW" ? 0 : toNumber(vatType) / 100;

  const net = qty * unitNet;
  const vat = net * vatRate;
  const gross = net + vat;

  dom.sumNet.textContent = formatMoney(net);
  dom.sumVat.textContent = formatMoney(vat);
  dom.sumGross.textContent = formatMoney(gross);

  return { net, vat, gross, vatRate };
}

function onSaveInvoice(event) {
  event.preventDefault();

  const seller = getActiveSeller();
  if (!seller) {
    alert("Wybierz lub dodaj sprzedawcę.");
    return;
  }

  const buyer = {
    name: dom.buyerNameInput.value.trim(),
    nip: dom.buyerNipInput.value.trim(),
    regon: dom.buyerRegonInput.value.trim(),
    address: dom.buyerAddressInput.value.trim(),
  };

  if (!buyer.name || !buyer.address) {
    alert("Uzupełnij nazwę i adres nabywcy.");
    return;
  }

  const totals = calculateTotals();
  const invoice = {
    id: createId(),
    invoiceNumber: dom.invoiceNumberInput.value.trim(),
    issueDate: dom.issueDateInput.value,
    serviceEndDate: dom.serviceEndDateInput.value,
    dueDate: dom.dueDateInput.value,
    ksefStatus: dom.ksefStatusInput.value,
    sellerId: seller.id,
    seller,
    buyer,
    item: {
      name: dom.itemNameInput.value.trim(),
      quantity: toNumber(dom.qtyInput.value),
      unitNet: toNumber(dom.unitNetInput.value),
      vatType: dom.vatTypeInput.value,
    },
    note: dom.noteInput.value.trim(),
    currency: dom.currencyInput.value,
    totals,
    monthGroup: toMonthKey(dom.issueDateInput.value),
    createdAt: new Date().toISOString(),
  };

  invoices.unshift(invoice);
  saveInvoices();

  rememberBuyer(buyer);
  rememberItemPreset(invoice.item.name);

  renderAll();
  resetFormForNewInvoice();
  showPreview(invoice);
}

function onSaveCostInvoice(event) {
  event.preventDefault();

  const issueDate = dom.costIssueDate.value;
  const net = toNumber(dom.costNet.value);
  const vatType = dom.costVatRate.value;
  const vatRate = vatType === "ZW" ? 0 : toNumber(vatType) / 100;
  const vat = net * vatRate;
  const gross = net + vat;

  const cost = {
    id: createId(),
    number: dom.costNumber.value.trim(),
    supplier: dom.costSupplier.value.trim(),
    supplierNip: dom.costSupplierNip.value.trim(),
    issueDate,
    dueDate: dom.costDueDate.value,
    net,
    vat,
    gross,
    vatType,
    status: dom.costStatus.value,
    category: dom.costCategory.value.trim(),
    monthGroup: toMonthKey(issueDate),
    createdAt: new Date().toISOString(),
  };

  costInvoices.unshift(cost);
  saveCostInvoices();

  dom.costForm.reset();
  setInitialCostDates();
  dom.costNet.value = "0.00";
  dom.costVatRate.value = "23";
  dom.costStatus.value = "NIEOPLACONA";

  renderAll();
}

async function onAddCostPdfs() {
  const files = Array.from(dom.costPdfInput.files || []);
  if (files.length === 0) {
    alert("Wybierz pliki PDF.");
    return;
  }

  const monthValue = dom.costPdfMonth.value;
  const monthKey = monthValue ? `${monthValue.slice(5, 7)}.${monthValue.slice(0, 4)}` : toMonthKey(toDateInput(new Date()));

  for (const file of files) {
    if (!file.name.toLowerCase().endsWith(".pdf")) continue;
    await addCostPdfRecord({
      id: createId(),
      name: file.name,
      monthGroup: monthKey,
      size: file.size,
      type: file.type || "application/pdf",
      createdAt: new Date().toISOString(),
      blob: file,
    });
  }

  dom.costPdfInput.value = "";
  await renderCostPdfGroups();
}

async function downloadAllCostPdfs() {
  const records = await getAllCostPdfRecords();
  if (records.length === 0) {
    alert("Brak plików PDF w archiwum.");
    return;
  }

  for (const record of records) {
    downloadCostPdfRecord(record);
  }
}

function onSellerSearch() {
  const query = dom.sellerSearchInput.value.trim().toLowerCase();
  if (!query) {
    dom.sellerSuggestions.hidden = true;
    return;
  }

  const matches = sellers.filter((seller) => searchSeller(seller, query)).slice(0, 10);
  if (matches.length === 0) {
    dom.sellerSuggestions.hidden = true;
    return;
  }

  dom.sellerSuggestions.innerHTML = "";
  matches.forEach((seller) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `${seller.name} | NIP: ${seller.nip || "-"}`;
    btn.addEventListener("click", () => {
      setActiveSeller(seller.id);
      dom.sellerSearchInput.value = seller.name;
      dom.sellerSuggestions.hidden = true;
    });
    dom.sellerSuggestions.appendChild(btn);
  });

  dom.sellerSuggestions.hidden = false;
}

function setActiveSeller(sellerId) {
  activeSellerId = sellerId;
  saveActiveSeller();
  renderActiveSellerInfo();
  renderSellersPanel();
}

function getActiveSeller() {
  return sellers.find((seller) => seller.id === activeSellerId) || null;
}

function renderActiveSellerInfo() {
  const seller = getActiveSeller();
  if (!seller) {
    dom.activeSellerInfo.innerHTML = "Brak aktywnego sprzedawcy.";
    return;
  }

  dom.activeSellerInfo.innerHTML = `
    <strong>Aktywny sprzedawca:</strong> ${escapeHtml(seller.name)}<br />
    NIP: ${escapeHtml(seller.nip || "-")}<br />
    ${escapeHtml(seller.address || "")}
  `;
}

function onSaveSeller() {
  const id = dom.sellerEditId.value.trim() || createId();
  const seller = normalizeSeller({
    id,
    name: dom.sellerName.value.trim(),
    nip: dom.sellerNip.value.trim(),
    regon: dom.sellerRegon.value.trim(),
    address: dom.sellerAddress.value.trim(),
    bank: dom.sellerBank.value.trim(),
    email: dom.sellerEmail.value.trim(),
  });

  if (!seller.name || !seller.address) {
    alert("Uzupełnij nazwę i adres sprzedawcy.");
    return;
  }

  const index = sellers.findIndex((entry) => entry.id === id);
  if (index >= 0) {
    sellers[index] = seller;
  } else {
    sellers.unshift(seller);
  }

  setActiveSeller(seller.id);
  saveSellers();
  clearSellerForm();
  renderAll();
}

function clearSellerForm() {
  dom.sellerForm.reset();
  dom.sellerEditId.value = "";
}

function fillSellerForm(seller) {
  dom.sellerEditId.value = seller.id;
  dom.sellerName.value = seller.name || "";
  dom.sellerNip.value = seller.nip || "";
  dom.sellerRegon.value = seller.regon || "";
  dom.sellerAddress.value = seller.address || "";
  dom.sellerBank.value = seller.bank || "";
  dom.sellerEmail.value = seller.email || "";
}

function renderSellersPanel() {
  const query = dom.sellersPanelSearch.value.trim().toLowerCase();
  const filtered = query ? sellers.filter((seller) => searchSeller(seller, query)) : sellers;

  dom.sellersList.innerHTML = "";
  if (filtered.length === 0) {
    dom.sellersList.innerHTML = "<p>Brak pasujących sprzedawców.</p>";
    return;
  }

  filtered.forEach((seller) => {
    const row = document.createElement("article");
    row.className = "buyer-row";
    const isActive = seller.id === activeSellerId;

    row.innerHTML = `
      <strong>${escapeHtml(seller.name)}${isActive ? " (aktywny)" : ""}</strong>
      <p>NIP: ${escapeHtml(seller.nip || "-")} | REGON: ${escapeHtml(seller.regon || "-")}</p>
      <p>${escapeHtml(seller.address || "")}</p>
      <div class="buyer-row-actions">
        <button class="btn btn-small use-seller-btn" type="button">Użyj</button>
        <button class="btn btn-small edit-seller-btn" type="button">Edytuj</button>
        <button class="btn btn-small delete-seller-btn" type="button">Usuń</button>
      </div>
    `;

    row.querySelector(".use-seller-btn").addEventListener("click", () => setActiveSeller(seller.id));
    row.querySelector(".edit-seller-btn").addEventListener("click", () => fillSellerForm(seller));
    row.querySelector(".delete-seller-btn").addEventListener("click", () => deleteSeller(seller.id));

    dom.sellersList.appendChild(row);
  });
}

function deleteSeller(sellerId) {
  if (sellers.length === 1) {
    alert("Musi pozostać przynajmniej jeden sprzedawca.");
    return;
  }

  const seller = sellers.find((entry) => entry.id === sellerId);
  if (!seller) return;

  if (!confirm(`Usunąć sprzedawcę: ${seller.name}?`)) return;

  sellers = sellers.filter((entry) => entry.id !== sellerId);
  if (activeSellerId === sellerId && sellers[0]) {
    activeSellerId = sellers[0].id;
  }

  saveSellers();
  saveActiveSeller();
  renderAll();
}

function onBuyerSearch() {
  const query = dom.buyerSearchInput.value.trim().toLowerCase();
  if (!query) {
    dom.buyerSuggestions.hidden = true;
    return;
  }

  const matches = buyers.filter((buyer) => searchBuyer(buyer, query)).slice(0, 10);
  if (matches.length === 0) {
    dom.buyerSuggestions.hidden = true;
    return;
  }

  dom.buyerSuggestions.innerHTML = "";
  matches.forEach((buyer) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `${buyer.name} | NIP: ${buyer.nip || "-"} | REGON: ${buyer.regon || "-"}`;
    btn.addEventListener("click", () => fillBuyerIntoForm(buyer));
    dom.buyerSuggestions.appendChild(btn);
  });

  dom.buyerSuggestions.hidden = false;
}

function fillBuyerIntoForm(buyer) {
  dom.buyerNameInput.value = buyer.name || "";
  dom.buyerNipInput.value = buyer.nip || "";
  dom.buyerRegonInput.value = buyer.regon || "";
  dom.buyerAddressInput.value = buyer.address || "";
  dom.buyerSearchInput.value = buyer.name || "";
  dom.buyerSuggestions.hidden = true;
}

function saveBuyerFromForm() {
  const buyer = {
    name: dom.buyerNameInput.value.trim(),
    nip: dom.buyerNipInput.value.trim(),
    regon: dom.buyerRegonInput.value.trim(),
    address: dom.buyerAddressInput.value.trim(),
  };

  if (!buyer.name || !buyer.address) {
    alert("Aby dodać nabywcę, uzupełnij nazwę i adres.");
    return;
  }

  rememberBuyer(buyer);
  renderBuyersPanel();
}

function rememberBuyer(buyer) {
  const key = buyerKey(buyer);
  const existingIndex = buyers.findIndex((entry) => buyerKey(entry) === key);

  if (existingIndex >= 0) {
    buyers[existingIndex] = { ...buyers[existingIndex], ...buyer };
  } else {
    buyers.unshift(buyer);
  }

  saveBuyers();
}

function renderBuyersPanel() {
  const query = dom.buyersPanelSearch.value.trim().toLowerCase();
  const filtered = query ? buyers.filter((buyer) => searchBuyer(buyer, query)) : buyers;

  dom.buyersList.innerHTML = "";
  if (filtered.length === 0) {
    dom.buyersList.innerHTML = "<p>Brak pasujących nabywców.</p>";
    return;
  }

  filtered.forEach((buyer) => {
    const row = document.createElement("article");
    row.className = "buyer-row";

    row.innerHTML = `
      <strong>${escapeHtml(buyer.name || "")}</strong>
      <p>NIP: ${escapeHtml(buyer.nip || "-")} | REGON: ${escapeHtml(buyer.regon || "-")}</p>
      <p>${escapeHtml(buyer.address || "")}</p>
      <div class="buyer-row-actions">
        <button class="btn btn-small use-buyer-btn" type="button">Użyj</button>
        <button class="btn btn-small delete-buyer-btn" type="button">Usuń</button>
      </div>
    `;

    row.querySelector(".use-buyer-btn").addEventListener("click", () => fillBuyerIntoForm(buyer));
    row.querySelector(".delete-buyer-btn").addEventListener("click", () => deleteBuyer(buyer));

    dom.buyersList.appendChild(row);
  });
}

function deleteBuyer(target) {
  if (!confirm(`Usunąć nabywcę: ${target.name}?`)) return;
  buyers = buyers.filter((buyer) => buyerKey(buyer) !== buyerKey(target));
  saveBuyers();
  renderBuyersPanel();
}

function renderSummary() {
  const currentMonthKey = toMonthKey(toDateInput(new Date()));
  const currentMonthLabel = monthLabelFromKey(currentMonthKey);

  const issuedThisMonth = invoices.filter((invoice) => toMonthKey(invoice.issueDate) === currentMonthKey);
  const costsThisMonth = costInvoices.filter((cost) => toMonthKey(cost.issueDate) === currentMonthKey);

  const sales = issuedThisMonth.reduce((sum, invoice) => sum + toNumber(invoice.totals && invoice.totals.gross), 0);
  const costs = costsThisMonth.reduce((sum, cost) => sum + toNumber(cost.gross), 0);
  const pending = invoices.filter((invoice) => invoice.ksefStatus === "DO_WYSYLKI").length;

  const cards = [
    { label: `Sprzedaż ${currentMonthLabel}`, value: formatMoney(sales) },
    { label: `Koszty ${currentMonthLabel}`, value: formatMoney(costs) },
    { label: "Saldo miesiąca", value: formatMoney(sales - costs) },
    { label: "Do wysyłki KSeF", value: String(pending) },
  ];

  dom.summaryCards.innerHTML = "";
  cards.forEach((card) => {
    const node = document.createElement("article");
    node.className = "summary-card";
    node.innerHTML = `<p>${escapeHtml(card.label)}</p><strong>${escapeHtml(card.value)}</strong>`;
    dom.summaryCards.appendChild(node);
  });
}

function renderIssuedGroups() {
  const monthFilter = dom.issuedMonthFilter.value.trim().toLowerCase();
  const textFilter = dom.issuedTextFilter.value.trim().toLowerCase();

  const filtered = invoices.filter((invoice) => {
    const monthKey = toMonthKey(invoice.issueDate);
    const monthLabel = monthLabelFromKey(monthKey).toLowerCase();
    const monthValue = `${monthKey} ${monthLabel}`;

    const text = `${
      invoice.invoiceNumber || ""
    } ${
      invoice.buyer && invoice.buyer.name || ""
    } ${
      invoice.buyer && invoice.buyer.nip || ""
    } ${
      invoice.buyer && invoice.buyer.address || ""
    } ${
      invoice.seller && invoice.seller.name || ""
    }`.toLowerCase();

    const monthOk = !monthFilter || monthValue.includes(monthFilter);
    const textOk = !textFilter || text.includes(textFilter);
    return monthOk && textOk;
  });

  dom.invoiceGroups.innerHTML = "";
  if (filtered.length === 0) {
    dom.invoiceGroups.innerHTML = "<p>Brak faktur dla wybranego filtra.</p>";
    return;
  }

  const grouped = groupByMonth(filtered);
  const keys = sortMonthKeysDesc(Object.keys(grouped));

  keys.forEach((monthKey) => {
    const groupNode = dom.groupTemplate.content.firstElementChild.cloneNode(true);
    const titleBtn = groupNode.querySelector(".month-title");
    const itemsRoot = groupNode.querySelector(".month-items");

    titleBtn.textContent = `${monthLabelFromKey(monthKey)} (${grouped[monthKey].length})`;

    grouped[monthKey].forEach((invoice) => {
      const row = dom.invoiceItemTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector(".inv-number").textContent = invoice.invoiceNumber;

      const badge = row.querySelector(".status-badge");
      badge.textContent = invoiceStatusLabel(invoice.ksefStatus);
      badge.className = `status-badge ${invoiceStatusClass(invoice.ksefStatus)}`;

      const gross = formatMoney(toNumber(invoice.totals && invoice.totals.gross), invoice.currency || "PLN");
      row.querySelector(".inv-meta").textContent = `${invoice.buyer && invoice.buyer.name || "-"} • ${invoice.issueDate || "-"} • ${gross}`;

      row.querySelector(".preview-btn").addEventListener("click", () => showPreview(invoice));
      row.querySelector(".pdf-btn").addEventListener("click", () => printInvoice(invoice));
      row.querySelector(".status-btn").addEventListener("click", () => cycleInvoiceStatus(invoice.id));

      itemsRoot.appendChild(row);
    });

    dom.invoiceGroups.appendChild(groupNode);
  });
}

function renderCostGroups() {
  dom.costGroups.innerHTML = "";
  if (costInvoices.length === 0) {
    dom.costGroups.innerHTML = "<p>Brak faktur kosztowych.</p>";
    return;
  }

  const grouped = groupByMonth(costInvoices);
  const keys = sortMonthKeysDesc(Object.keys(grouped));

  keys.forEach((monthKey) => {
    const groupNode = dom.groupTemplate.content.firstElementChild.cloneNode(true);
    const titleBtn = groupNode.querySelector(".month-title");
    const itemsRoot = groupNode.querySelector(".month-items");

    titleBtn.textContent = `${monthLabelFromKey(monthKey)} (${grouped[monthKey].length})`;

    grouped[monthKey].forEach((cost) => {
      const row = dom.costItemTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector(".cost-number").textContent = cost.number;

      const badge = row.querySelector(".cost-status");
      badge.textContent = cost.status === "OPLACONA" ? "Opłacona" : "Nieopłacona";
      badge.className = `status-badge ${cost.status === "OPLACONA" ? "status-paid" : "status-unpaid"}`;

      row.querySelector(".cost-meta").textContent = `${cost.supplier} • ${cost.issueDate} • ${formatMoney(cost.gross)}`;
      row.querySelector(".cost-status-btn").addEventListener("click", () => toggleCostStatus(cost.id));

      itemsRoot.appendChild(row);
    });

    dom.costGroups.appendChild(groupNode);
  });
}

async function renderCostPdfGroups() {
  const records = await getAllCostPdfRecords();
  dom.costPdfGroups.innerHTML = "";

  if (records.length === 0) {
    dom.costPdfGroups.innerHTML = "<p>Brak zapisanych plików PDF kosztowych.</p>";
    return;
  }

  const grouped = records.reduce((acc, record) => {
    if (!acc[record.monthGroup]) acc[record.monthGroup] = [];
    acc[record.monthGroup].push(record);
    return acc;
  }, {});

  const keys = sortMonthKeysDesc(Object.keys(grouped));
  keys.forEach((monthKey) => {
    const groupNode = dom.groupTemplate.content.firstElementChild.cloneNode(true);
    const titleBtn = groupNode.querySelector(".month-title");
    const itemsRoot = groupNode.querySelector(".month-items");

    titleBtn.textContent = `${monthLabelFromKey(monthKey)} (${grouped[monthKey].length})`;

    grouped[monthKey].forEach((record) => {
      const row = dom.costPdfItemTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector(".pdf-name").textContent = record.name;
      row.querySelector(".pdf-meta").textContent = `${formatBytes(record.size)} • ${formatDateTime(record.createdAt)}`;

      row.querySelector(".pdf-download-btn").addEventListener("click", () => downloadCostPdfRecord(record));
      row.querySelector(".pdf-delete-btn").addEventListener("click", async () => {
        await deleteCostPdfRecord(record.id);
        await renderCostPdfGroups();
      });

      itemsRoot.appendChild(row);
    });

    dom.costPdfGroups.appendChild(groupNode);
  });
}

function cycleInvoiceStatus(invoiceId) {
  const index = invoices.findIndex((invoice) => invoice.id === invoiceId);
  if (index < 0) return;

  const current = invoices[index].ksefStatus || "DO_WYSYLKI";
  const next = statusOrder[(statusOrder.indexOf(current) + 1) % statusOrder.length];
  invoices[index].ksefStatus = next;

  saveInvoices();
  renderAll();
}

function toggleCostStatus(costId) {
  const index = costInvoices.findIndex((cost) => cost.id === costId);
  if (index < 0) return;

  costInvoices[index].status = costInvoices[index].status === "OPLACONA" ? "NIEOPLACONA" : "OPLACONA";
  saveCostInvoices();
  renderAll();
}

function showPreview(invoice) {
  previewInvoiceId = invoice.id;
  dom.previewContent.innerHTML = renderInvoicePreviewHtml(invoice);
  dom.previewDialog.showModal();
}

function printInvoice(invoice) {
  const html = renderInvoicePreviewHtml(invoice);
  const frame = document.createElement("iframe");
  frame.style.position = "fixed";
  frame.style.right = "0";
  frame.style.bottom = "0";
  frame.style.width = "0";
  frame.style.height = "0";
  frame.style.border = "0";
  document.body.appendChild(frame);

  const printDoc = frame.contentWindow.document;
  printDoc.open();
  printDoc.write(`
    <!doctype html>
    <html lang="pl">
      <head>
        <meta charset="UTF-8" />
        <title>${escapeHtml(invoice.invoiceNumber || "Faktura")}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111; padding: 20px; }
          .invoice-preview { border: 1px solid #dce4f1; border-radius: 12px; padding: 16px; }
          .preview-head { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; border-bottom: 1px solid #e6edf8; margin-bottom: 12px; padding-bottom: 10px; }
          h3, h4 { margin: 0 0 6px; }
          p { margin: 2px 0; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th, td { border: 1px solid #dbe4f1; padding: 7px; text-align: left; font-size: 12px; }
          .preview-totals { margin-top: 10px; display: flex; justify-content: flex-end; }
          .preview-totals div { width: 300px; border: 1px solid #dfe7f4; border-radius: 10px; padding: 10px; }
          .preview-totals p { display: flex; justify-content: space-between; margin: 6px 0; }
          @media print {
            @page { margin: 12mm; }
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        ${html}
      </body>
    </html>
  `);
  printDoc.close();

  frame.onload = () => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(() => frame.remove(), 1200);
  };
}

function renderInvoicePreviewHtml(invoice) {
  const previewSeller = invoice.seller || getActiveSeller() || defaultSellers[0];
  const vatLabel = invoice.item && invoice.item.vatType === "ZW" ? "ZW" : `${invoice.item && invoice.item.vatType || "0"}%`;
  const vatAmount = invoice.item && invoice.item.vatType === "ZW"
    ? "zwolniony"
    : formatMoney(toNumber(invoice.totals && invoice.totals.vat), invoice.currency || "PLN");

  return `
    <article class="invoice-preview" data-id="${escapeHtml(invoice.id || "")}">
      <div class="preview-head">
        <div>
          <h3>FAKTURA ${escapeHtml(invoice.invoiceNumber || "")}</h3>
          <p><strong>Data wystawienia:</strong> ${escapeHtml(invoice.issueDate || "")}</p>
          <p><strong>Data zakończenia usługi:</strong> ${escapeHtml(invoice.serviceEndDate || "")}</p>
          <p><strong>Termin płatności:</strong> ${escapeHtml(invoice.dueDate || "")}</p>
          <p><strong>Status KSeF:</strong> ${escapeHtml(invoiceStatusLabel(invoice.ksefStatus))}</p>
        </div>
        <div>
          <h4>Sprzedawca</h4>
          <p>${escapeHtml(previewSeller.name || "")}</p>
          <p>${escapeHtml(previewSeller.address || "")}</p>
          <p>NIP: ${escapeHtml(previewSeller.nip || "-")}</p>
          <p>REGON: ${escapeHtml(previewSeller.regon || "-")}</p>
          <p>Konto: ${escapeHtml(previewSeller.bank || "-")}</p>
        </div>
      </div>

      <div class="preview-head">
        <div>
          <h4>Nabywca</h4>
          <p>${escapeHtml(invoice.buyer && invoice.buyer.name || "")}</p>
          <p>${escapeHtml(invoice.buyer && invoice.buyer.address || "")}</p>
          <p>NIP: ${escapeHtml(invoice.buyer && invoice.buyer.nip || "-")}</p>
          <p>REGON: ${escapeHtml(invoice.buyer && invoice.buyer.regon || "-")}</p>
        </div>
        <div>
          <h4>Uwagi</h4>
          <p>${escapeHtml(invoice.note || "-")}</p>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Pozycja</th>
            <th>Ilość</th>
            <th>Cena netto</th>
            <th>VAT</th>
            <th>Wartość brutto</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>${escapeHtml(invoice.item && invoice.item.name || "")}</td>
            <td>${escapeHtml(String(invoice.item && invoice.item.quantity || ""))}</td>
            <td>${formatMoney(toNumber(invoice.item && invoice.item.unitNet), invoice.currency || "PLN")}</td>
            <td>${escapeHtml(vatLabel)}</td>
            <td>${formatMoney(toNumber(invoice.totals && invoice.totals.gross), invoice.currency || "PLN")}</td>
          </tr>
        </tbody>
      </table>

      <div class="preview-totals">
        <div>
          <p><span>Netto:</span><strong>${formatMoney(toNumber(invoice.totals && invoice.totals.net), invoice.currency || "PLN")}</strong></p>
          <p><span>VAT:</span><strong>${vatAmount}</strong></p>
          <p><span>Brutto:</span><strong>${formatMoney(toNumber(invoice.totals && invoice.totals.gross), invoice.currency || "PLN")}</strong></p>
        </div>
      </div>
    </article>
  `;
}

function exportCurrentToKsefJson() {
  const totals = calculateTotals();
  const seller = getActiveSeller();

  const draft = {
    schema: "PL_FA(2)-roboczy",
    invoiceNumber: dom.invoiceNumberInput.value.trim(),
    issueDate: dom.issueDateInput.value,
    serviceEndDate: dom.serviceEndDateInput.value,
    dueDate: dom.dueDateInput.value,
    ksefStatus: dom.ksefStatusInput.value,
    seller,
    buyer: {
      name: dom.buyerNameInput.value.trim(),
      nip: dom.buyerNipInput.value.trim(),
      regon: dom.buyerRegonInput.value.trim(),
      address: dom.buyerAddressInput.value.trim(),
    },
    item: {
      name: dom.itemNameInput.value.trim(),
      quantity: toNumber(dom.qtyInput.value),
      unitNet: toNumber(dom.unitNetInput.value),
      vatType: dom.vatTypeInput.value,
    },
    note: dom.noteInput.value.trim(),
    totals,
    currency: dom.currencyInput.value,
    generatedAt: new Date().toISOString(),
  };

  const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${draft.invoiceNumber || "faktura"}-ksef.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function renderItemPresets() {
  dom.itemPresets.innerHTML = "";
  itemPresets.forEach((preset) => {
    const option = document.createElement("option");
    option.value = preset;
    dom.itemPresets.appendChild(option);
  });
}

function rememberItemPreset(value) {
  const text = (value || "").trim();
  if (!text) return;

  if (!itemPresets.some((entry) => entry.toLowerCase() === text.toLowerCase())) {
    itemPresets.unshift(text);
    if (itemPresets.length > 40) itemPresets = itemPresets.slice(0, 40);
    saveItemPresets();
    renderItemPresets();
  }
}

function invoiceStatusLabel(status) {
  if (status === "WYSLANA") return "Wysłana";
  if (status === "UPO") return "UPO";
  return "Do wysyłki";
}

function invoiceStatusClass(status) {
  if (status === "WYSLANA") return "status-sent";
  if (status === "UPO") return "status-upo";
  return "status-pending";
}

function groupByMonth(data) {
  return data.reduce((acc, entry) => {
    const key = entry.monthGroup || toMonthKey(entry.issueDate);
    if (!acc[key]) acc[key] = [];
    acc[key].push(entry);
    return acc;
  }, {});
}

function sortMonthKeysDesc(keys) {
  return keys.sort((a, b) => monthKeyToDate(b) - monthKeyToDate(a));
}

function monthKeyToDate(key) {
  const [mm, yyyy] = key.split(".").map(Number);
  return new Date(yyyy, mm - 1);
}

function monthLabelFromKey(key) {
  const [mm, yyyy] = key.split(".").map(Number);
  const monthName = MONTHS_PL[Math.max(0, Math.min(11, mm - 1))] || "";
  return `${monthName} ${yyyy}`;
}

function toDateInput(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toMonthKey(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return `${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;
}

function formatMoney(value, currency = "PLN") {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(toNumber(value));
}

function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function buyerKey(buyer) {
  return `${String(buyer.name || "").trim().toLowerCase()}|${String(buyer.nip || "").trim()}|${String(buyer.address || "").trim().toLowerCase()}`;
}

function searchBuyer(buyer, query) {
  return [buyer.name, buyer.address, buyer.nip, buyer.regon]
    .some((value) => String(value || "").toLowerCase().includes(query));
}

function searchSeller(seller, query) {
  return [seller.name, seller.address, seller.nip, seller.regon, seller.email]
    .some((value) => String(value || "").toLowerCase().includes(query));
}

function normalizeSeller(value) {
  return {
    id: value.id || createId(),
    name: value.name || "",
    nip: value.nip || "",
    regon: value.regon || "",
    address: value.address || "",
    bank: value.bank || "",
    email: value.email || "",
  };
}

function mergeBuyers(seed, custom) {
  const map = new Map();
  [...seed, ...custom].forEach((buyer) => {
    if (!buyer || !buyer.name) return;
    map.set(buyerKey(buyer), {
      name: buyer.name || "",
      nip: buyer.nip || "",
      regon: buyer.regon || "",
      address: buyer.address || "",
    });
  });
  return Array.from(map.values());
}

function mergeSellers(seed, custom) {
  const map = new Map();
  [...seed, ...custom].forEach((seller) => {
    const normalized = normalizeSeller(seller || {});
    if (!normalized.name) return;
    map.set(normalized.id, normalized);
  });
  return Array.from(map.values());
}

function mergePresets(seed, custom) {
  const map = new Map();
  [...seed, ...custom].forEach((value) => {
    const text = String(value || "").trim();
    if (!text) return;
    map.set(text.toLowerCase(), text);
  });
  return Array.from(map.values());
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.round(Math.random() * 1e9)}`;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDateTime(iso) {
  try {
    return new Date(iso).toLocaleString("pl-PL");
  } catch {
    return iso || "";
  }
}

function formatBytes(size) {
  const value = toNumber(size);
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / (1024 * 1024)).toFixed(2)} MB`;
}

function loadArray(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function saveInvoices() {
  saveArray(STORAGE.invoices, invoices);
}

function saveCostInvoices() {
  saveArray(STORAGE.costInvoices, costInvoices);
}

function saveBuyers() {
  saveArray(STORAGE.buyers, buyers);
}

function saveSellers() {
  saveArray(STORAGE.sellers, sellers);
}

function saveActiveSeller() {
  localStorage.setItem(STORAGE.activeSellerId, activeSellerId);
}

function saveItemPresets() {
  saveArray(STORAGE.itemPresets, itemPresets);
}

async function openCostPdfDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("faktury-app-db", 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("costPdfs")) {
        const store = db.createObjectStore("costPdfs", { keyPath: "id" });
        store.createIndex("monthGroup", "monthGroup", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function addCostPdfRecord(record) {
  const db = await costPdfDb;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("costPdfs", "readwrite");
    tx.objectStore("costPdfs").put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getAllCostPdfRecords() {
  const db = await costPdfDb;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("costPdfs", "readonly");
    const req = tx.objectStore("costPdfs").getAll();
    req.onsuccess = () => {
      const result = Array.isArray(req.result) ? req.result : [];
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      resolve(result);
    };
    req.onerror = () => reject(req.error);
  });
}

async function deleteCostPdfRecord(id) {
  const db = await costPdfDb;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("costPdfs", "readwrite");
    tx.objectStore("costPdfs").delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function downloadCostPdfRecord(record) {
  const blob = record.blob instanceof Blob
    ? record.blob
    : new Blob([record.blob], { type: record.type || "application/pdf" });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = record.name || "faktura-kosztowa.pdf";
  link.click();
  URL.revokeObjectURL(url);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/sw.js").catch(() => {
    // no-op for environments where SW is blocked
  });
}
