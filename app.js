const STORAGE = {
  invoices: "ksef-issued-invoices-v4",
  costInvoices: "ksef-cost-invoices-v2",
  buyers: "ksef-buyers-v3",
  sellers: "ksef-sellers-v1",
  activeSellerId: "ksef-active-seller-id-v1",
  itemPresets: "ksef-item-presets-v3",
  settings: "ksef-settings-v1",
  ksefQueue: "ksef-queue-v1",
  draft: "ksef-form-draft-v1",
  legacyInvoicesV3: "ksef-issued-invoices-v3",
  legacyInvoicesV2: "ksef-issued-invoices-v2",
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

const statusOrder = ["DO_WYSYLKI", "WYSLANA", "UPO"];
const paymentStatusOrder = ["NIEOPLACONA", "CZESCIOWO", "OPLACONA"];
const queueStatusOrder = ["OCZEKUJE", "PRZETWARZANIE", "WYSLANA", "UPO", "BLAD"];
const SELLER_LOOKUP = {
  mfApiBase: "https://wl-api.mf.gov.pl/api",
  krsSearchBase: "https://wyszukiwarka-krs-api.ms.gov.pl/api",
  krsOpenApiBase: "https://api-krs.ms.gov.pl/api/krs",
  krsXApiKey: "TopSecretApiKey",
};
const KRS_TOKEN_POSITIONS = {
  krs: [193, 8, 327, 501, 112, 74, 409, 226, 16, 306],
  timestamp: [492, 141, 364, 78, 259, 12, 430, 384, 97, 503, 67, 35, 471, 218],
  checksum: [24, 46, 174, 345],
  shiftMarker: 11,
};

const defaultSettings = {
  invoicePrefix: "FV",
  dueDays: 14,
  defaultCurrency: "PLN",
  defaultPaymentMethod: "PRZELEW",
  ksefEnv: "demo",
  ksefBridgeUrl: "",
  ksefCredentialHint: "",
};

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

const dom = {
  form: document.getElementById("invoiceForm"),
  issueDateInput: document.getElementById("issueDate"),
  serviceEndDateInput: document.getElementById("serviceEndDate"),
  dueDateInput: document.getElementById("dueDate"),
  dueByAgreementInput: document.getElementById("dueByAgreement"),
  invoiceNumberInput: document.getElementById("invoiceNumber"),
  ksefStatusInput: document.getElementById("ksefStatus"),
  paymentMethodInput: document.getElementById("paymentMethod"),
  paymentStatusInput: document.getElementById("paymentStatus"),
  currencyInput: document.getElementById("currency"),

  sellerSearchInput: document.getElementById("sellerSearch"),
  sellerOnlineLookupBtn: document.getElementById("sellerOnlineLookupBtn"),
  sellerLookupStatus: document.getElementById("sellerLookupStatus"),
  sellerSuggestions: document.getElementById("sellerSuggestions"),
  activeSellerInfo: document.getElementById("activeSellerInfo"),

  buyerSearchInput: document.getElementById("buyerSearch"),
  buyerOnlineLookupBtn: document.getElementById("buyerOnlineLookupBtn"),
  buyerLookupStatus: document.getElementById("buyerLookupStatus"),
  buyerSuggestions: document.getElementById("buyerSuggestions"),
  buyerNameInput: document.getElementById("buyerName"),
  buyerNipInput: document.getElementById("buyerNip"),
  buyerRegonInput: document.getElementById("buyerRegon"),
  buyerAddressInput: document.getElementById("buyerAddress"),

  invoiceItemsRows: document.getElementById("invoiceItemsRows"),
  addItemRowBtn: document.getElementById("addItemRowBtn"),
  invoiceItemRowTemplate: document.getElementById("invoiceItemRowTemplate"),
  itemPresets: document.getElementById("itemPresets"),

  noteInput: document.getElementById("invoiceNote"),
  tagsInput: document.getElementById("invoiceTags"),
  internalNoteInput: document.getElementById("invoiceInternalNote"),

  sumNet: document.getElementById("sumNet"),
  sumVat: document.getElementById("sumVat"),
  sumGross: document.getElementById("sumGross"),
  vatSummary: document.getElementById("vatSummary"),

  invoiceGroups: document.getElementById("invoiceGroups"),
  summaryCards: document.getElementById("summaryCards"),
  issuedMonthFilter: document.getElementById("issuedMonthFilter"),
  issuedTextFilter: document.getElementById("issuedTextFilter"),
  issuedKsefFilter: document.getElementById("issuedKsefFilter"),
  issuedPaymentFilter: document.getElementById("issuedPaymentFilter"),

  previewDialog: document.getElementById("previewDialog"),
  previewContent: document.getElementById("previewContent"),
  printPreviewBtn: document.getElementById("printPreviewBtn"),

  groupTemplate: document.getElementById("groupTemplate"),
  invoiceItemTemplate: document.getElementById("invoiceItemTemplate"),
  costItemTemplate: document.getElementById("costItemTemplate"),
  costPdfItemTemplate: document.getElementById("costPdfItemTemplate"),
  ksefQueueItemTemplate: document.getElementById("ksefQueueItemTemplate"),

  issuedTabBtn: document.getElementById("issuedTabBtn"),
  costTabBtn: document.getElementById("costTabBtn"),
  ksefTabBtn: document.getElementById("ksefTabBtn"),
  issuedView: document.getElementById("issuedView"),
  costView: document.getElementById("costView"),
  ksefView: document.getElementById("ksefView"),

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

  ksefQueueList: document.getElementById("ksefQueueList"),
  ksefConfigInfo: document.getElementById("ksefConfigInfo"),
  sendKsefQueueBtn: document.getElementById("sendKsefQueueBtn"),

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

  settingsForm: document.getElementById("settingsForm"),
  saveSettingsBtn: document.getElementById("saveSettingsBtn"),
  settingInvoicePrefix: document.getElementById("settingInvoicePrefix"),
  settingDueDays: document.getElementById("settingDueDays"),
  settingDefaultCurrency: document.getElementById("settingDefaultCurrency"),
  settingDefaultPaymentMethod: document.getElementById("settingDefaultPaymentMethod"),
  settingKsefEnv: document.getElementById("settingKsefEnv"),
  settingKsefBridgeUrl: document.getElementById("settingKsefBridgeUrl"),
  settingKsefCredentialHint: document.getElementById("settingKsefCredentialHint"),

  newInvoiceBtn: document.getElementById("newInvoiceBtn"),
  copyLastInvoiceBtn: document.getElementById("copyLastInvoiceBtn"),
  loadLastForBuyerBtn: document.getElementById("loadLastForBuyerBtn"),
  exportKsefBtn: document.getElementById("exportKsefBtn"),
  exportKsefXmlBtn: document.getElementById("exportKsefXmlBtn"),
  queueToKsefBtn: document.getElementById("queueToKsefBtn"),
  saveSellerBtn: document.getElementById("saveSellerBtn"),
  sellerFormOnlineLookupBtn: document.getElementById("sellerFormOnlineLookupBtn"),
  saveBuyerFromFormBtn: document.getElementById("saveBuyerFromFormBtn"),
  buyerFormOnlineLookupBtn: document.getElementById("buyerFormOnlineLookupBtn"),
  addBuyerFromFormBtn: document.getElementById("addBuyerFromFormBtn"),
  exportMonthCsvBtn: document.getElementById("exportMonthCsvBtn"),
  bulkQueueKsefBtn: document.getElementById("bulkQueueKsefBtn"),
  exportBackupBtn: document.getElementById("exportBackupBtn"),
  importBackupInput: document.getElementById("importBackupInput"),
  importBackupBtn: document.getElementById("importBackupBtn"),
};

let invoices = [];
let costInvoices = [];
let buyers = [];
let sellers = [];
let settings = { ...defaultSettings };
let ksefQueue = [];
let activeSellerId = "";
let itemPresets = [];
let previewInvoiceId = "";
let draftSaveTimer = null;
let sellerLookupInProgress = false;
let buyerLookupInProgress = false;

const costPdfDb = openCostPdfDb();

init();

function init() {
  migrateLegacyData();

  invoices = loadArray(STORAGE.invoices, []).map(normalizeInvoiceRecord);
  costInvoices = loadArray(STORAGE.costInvoices, []);
  buyers = mergeBuyers(defaultBuyers, loadArray(STORAGE.buyers, []));
  sellers = mergeSellers(defaultSellers, loadArray(STORAGE.sellers, []));
  itemPresets = mergePresets(defaultItemPresets, loadArray(STORAGE.itemPresets, []));
  settings = { ...defaultSettings, ...loadObject(STORAGE.settings, {}) };
  ksefQueue = loadArray(STORAGE.ksefQueue, []).map(normalizeQueueItem);

  activeSellerId = localStorage.getItem(STORAGE.activeSellerId) || (sellers[0] && sellers[0].id) || "";
  if (!sellers.some((seller) => seller.id === activeSellerId) && sellers[0]) {
    activeSellerId = sellers[0].id;
  }

  saveInvoices();
  saveCostInvoices();
  saveBuyers();
  saveSellers();
  saveItemPresets();
  saveSettings();
  saveKsefQueue();
  saveActiveSeller();

  setInitialInvoiceDates();
  setInitialCostDates();
  setDefaultCostPdfMonth();
  renderItemPresets();
  renderSettingsForm();
  ensureAtLeastOneInvoiceRow();
  setDefaultInvoiceNumber();
  applySettingsToFormDefaults();
  restoreDraftIfAvailable();
  calculateTotals();

  bindEvents();
  renderAll();
  registerServiceWorker();
}

function bindEvents() {
  dom.form.addEventListener("submit", onSaveInvoice);

  dom.form.addEventListener("input", (event) => {
    if (event.target.closest(".invoice-row")) {
      calculateTotals();
    }
    scheduleDraftSave();
  });
  dom.form.addEventListener("change", (event) => {
    if (event.target.closest(".invoice-row")) {
      calculateTotals();
    }
    scheduleDraftSave();
  });

  dom.issueDateInput.addEventListener("change", () => {
    setServiceEndFromIssueDate(dom.issueDateInput.value);
    setDueDateFromIssueDate(dom.issueDateInput.value);
    setDefaultInvoiceNumber();
    scheduleDraftSave();
  });
  dom.dueByAgreementInput.addEventListener("change", () => {
    syncDueDateMode();
    scheduleDraftSave();
  });

  dom.addItemRowBtn.addEventListener("click", () => {
    addItemRow({ name: "", quantity: 1, unit: "szt.", unitNet: 0, vatType: "ZW" });
    calculateTotals();
    scheduleDraftSave();
  });

  dom.sellerSearchInput.addEventListener("input", onSellerSearch);
  dom.sellerOnlineLookupBtn.addEventListener("click", onSellerOnlineLookupFromMain);
  dom.sellersPanelSearch.addEventListener("input", renderSellersPanel);

  dom.buyerSearchInput.addEventListener("input", onBuyerSearch);
  dom.buyerOnlineLookupBtn.addEventListener("click", onBuyerOnlineLookupFromMain);
  dom.buyersPanelSearch.addEventListener("input", renderBuyersPanel);

  dom.newInvoiceBtn.addEventListener("click", resetFormForNewInvoice);
  dom.copyLastInvoiceBtn.addEventListener("click", copyLastInvoiceToForm);
  dom.loadLastForBuyerBtn.addEventListener("click", loadLastInvoiceForBuyer);

  dom.exportKsefBtn.addEventListener("click", exportCurrentToKsefJson);
  dom.exportKsefXmlBtn.addEventListener("click", exportCurrentToKsefXml);
  dom.queueToKsefBtn.addEventListener("click", queueCurrentInvoiceFromForm);

  dom.saveSellerBtn.addEventListener("click", onSaveSeller);
  dom.sellerFormOnlineLookupBtn.addEventListener("click", onSellerOnlineLookupFromForm);
  dom.buyerFormOnlineLookupBtn.addEventListener("click", onBuyerOnlineLookupFromForm);
  dom.saveBuyerFromFormBtn.addEventListener("click", saveBuyerFromForm);
  dom.addBuyerFromFormBtn.addEventListener("click", saveBuyerFromForm);

  dom.issuedMonthFilter.addEventListener("input", renderIssuedGroups);
  dom.issuedTextFilter.addEventListener("input", renderIssuedGroups);
  dom.issuedKsefFilter.addEventListener("change", renderIssuedGroups);
  dom.issuedPaymentFilter.addEventListener("change", renderIssuedGroups);

  dom.issuedTabBtn.addEventListener("click", () => activateTab("issued"));
  dom.costTabBtn.addEventListener("click", () => activateTab("cost"));
  dom.ksefTabBtn.addEventListener("click", () => activateTab("ksef"));

  dom.costForm.addEventListener("submit", onSaveCostInvoice);

  dom.addCostPdfBtn.addEventListener("click", onAddCostPdfs);
  dom.downloadAllCostPdfsBtn.addEventListener("click", downloadAllCostPdfs);

  dom.printPreviewBtn.addEventListener("click", () => {
    const invoice = invoices.find((entry) => entry.id === previewInvoiceId);
    if (invoice) printInvoice(invoice);
  });

  dom.sendKsefQueueBtn.addEventListener("click", sendEntireKsefQueue);
  dom.exportMonthCsvBtn.addEventListener("click", exportIssuedCsv);
  dom.bulkQueueKsefBtn.addEventListener("click", bulkQueueFilteredInvoices);

  dom.saveSettingsBtn.addEventListener("click", onSaveSettings);
  dom.settingsForm.addEventListener("input", onSettingsPreviewInput);

  dom.exportBackupBtn.addEventListener("click", exportBackup);
  dom.importBackupBtn.addEventListener("click", importBackupFromFile);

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
  renderKsefQueue();
  renderKsefConfigInfo();
}

function activateTab(name) {
  const isIssued = name === "issued";
  const isCost = name === "cost";
  const isKsef = name === "ksef";

  dom.issuedTabBtn.classList.toggle("active", isIssued);
  dom.costTabBtn.classList.toggle("active", isCost);
  dom.ksefTabBtn.classList.toggle("active", isKsef);

  dom.issuedView.classList.toggle("active", isIssued);
  dom.costView.classList.toggle("active", isCost);
  dom.ksefView.classList.toggle("active", isKsef);
}

function migrateLegacyData() {
  const current = loadArray(STORAGE.invoices, []);
  if (current.length > 0) return;

  const legacyV3 = loadArray(STORAGE.legacyInvoicesV3, []);
  const legacyV2 = loadArray(STORAGE.legacyInvoicesV2, []);
  const source = legacyV3.length > 0 ? legacyV3 : legacyV2;

  if (source.length > 0) {
    const migrated = source.map((entry) => normalizeInvoiceRecord(entry));
    saveArray(STORAGE.invoices, migrated);
  }

  const oldBuyers = loadArray(STORAGE.legacyBuyers, []);
  if (oldBuyers.length > 0 && loadArray(STORAGE.buyers, []).length === 0) {
    saveArray(STORAGE.buyers, mergeBuyers(defaultBuyers, oldBuyers));
  }
}

function normalizeInvoiceRecord(invoice) {
  const seller = normalizeSeller(invoice.seller || {});
  const item = invoice.item || {};

  const items = Array.isArray(invoice.items) && invoice.items.length > 0
    ? invoice.items.map(normalizeInvoiceItem)
    : [
      normalizeInvoiceItem({
        name: item.name || "",
        quantity: item.quantity || 1,
        unit: item.unit || "szt.",
        unitNet: item.unitNet || 0,
        vatType: item.vatType || "ZW",
      }),
    ];

  const totals = calculateTotalsForItems(items);

  return {
    id: invoice.id || createId(),
    invoiceNumber: invoice.invoiceNumber || "",
    issueDate: invoice.issueDate || toDateInput(new Date()),
    serviceEndDate: invoice.serviceEndDate || "",
    dueDate: invoice.dueDate || "",
    dueByAgreement: invoice.dueByAgreement === true || (!invoice.dueDate && invoice.dueByAgreement !== false),
    ksefStatus: statusOrder.includes(invoice.ksefStatus) ? invoice.ksefStatus : "DO_WYSYLKI",
    paymentMethod: invoice.paymentMethod || "PRZELEW",
    paymentStatus: paymentStatusOrder.includes(invoice.paymentStatus) ? invoice.paymentStatus : "NIEOPLACONA",
    sellerId: invoice.sellerId || seller.id,
    seller,
    buyer: {
      name: invoice.buyer && invoice.buyer.name || "",
      nip: invoice.buyer && invoice.buyer.nip || "",
      regon: invoice.buyer && invoice.buyer.regon || "",
      address: invoice.buyer && invoice.buyer.address || "",
    },
    item: items[0],
    items,
    note: invoice.note || "",
    tags: Array.isArray(invoice.tags) ? invoice.tags : parseTags(invoice.tags || ""),
    internalNote: invoice.internalNote || "",
    currency: invoice.currency || "PLN",
    totals,
    vatSummary: totals.vatSummary,
    monthGroup: invoice.monthGroup || toMonthKey(invoice.issueDate),
    ksefReferenceNumber: invoice.ksefReferenceNumber || "",
    upoNumber: invoice.upoNumber || "",
    createdAt: invoice.createdAt || new Date().toISOString(),
    updatedAt: invoice.updatedAt || invoice.createdAt || new Date().toISOString(),
  };
}

function normalizeInvoiceItem(item) {
  return {
    id: item.id || createId(),
    name: item.name || "",
    quantity: Math.max(1, toNumber(item.quantity) || 1),
    unit: item.unit || "szt.",
    unitNet: toNumber(item.unitNet),
    vatType: ["23", "8", "5", "0", "ZW"].includes(String(item.vatType)) ? String(item.vatType) : "ZW",
  };
}

function normalizeQueueItem(item) {
  return {
    id: item.id || createId(),
    invoiceId: item.invoiceId || "",
    invoiceNumber: item.invoiceNumber || "",
    env: item.env || settings.ksefEnv || "demo",
    status: queueStatusOrder.includes(item.status) ? item.status : "OCZEKUJE",
    attempts: toNumber(item.attempts),
    lastMessage: item.lastMessage || "",
    createdAt: item.createdAt || new Date().toISOString(),
    lastAttemptAt: item.lastAttemptAt || "",
    upoNumber: item.upoNumber || "",
    ksefReferenceNumber: item.ksefReferenceNumber || "",
    invoiceSnapshot: item.invoiceSnapshot ? normalizeInvoiceRecord(item.invoiceSnapshot) : null,
  };
}

function setInitialInvoiceDates() {
  const today = new Date();
  dom.issueDateInput.value = toDateInput(today);
  setServiceEndFromIssueDate(dom.issueDateInput.value);
  dom.dueByAgreementInput.checked = true;
  setDueDateFromIssueDate(dom.issueDateInput.value);
  syncDueDateMode();
  dom.ksefStatusInput.value = "DO_WYSYLKI";
  dom.paymentStatusInput.value = "NIEOPLACONA";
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
  if (isDueByAgreement()) return;
  const issueDate = new Date(issueDateStr);
  issueDate.setDate(issueDate.getDate() + clamp(toNumber(settings.dueDays), 1, 90));
  dom.dueDateInput.value = toDateInput(issueDate);
}

function isDueByAgreement() {
  return Boolean(dom.dueByAgreementInput && dom.dueByAgreementInput.checked);
}

function syncDueDateMode() {
  const byAgreement = isDueByAgreement();
  dom.dueDateInput.disabled = byAgreement;
  dom.dueDateInput.required = !byAgreement;

  if (byAgreement) {
    if (dom.dueDateInput.value) {
      dom.dueDateInput.dataset.lastDateValue = dom.dueDateInput.value;
    }
    dom.dueDateInput.value = "";
    return;
  }

  if (!dom.dueDateInput.value) {
    const remembered = dom.dueDateInput.dataset.lastDateValue || "";
    if (remembered) {
      dom.dueDateInput.value = remembered;
    } else {
      setDueDateFromIssueDate(dom.issueDateInput.value);
    }
  }
}

function applySettingsToFormDefaults() {
  dom.currencyInput.value = settings.defaultCurrency || "PLN";
  dom.paymentMethodInput.value = settings.defaultPaymentMethod || "PRZELEW";
}

function resetFormForNewInvoice() {
  dom.form.reset();
  dom.invoiceItemsRows.innerHTML = "";
  ensureAtLeastOneInvoiceRow();
  setInitialInvoiceDates();
  applySettingsToFormDefaults();
  setDefaultInvoiceNumber();
  calculateTotals();
  renderActiveSellerInfo();
  setSellerLookupStatus("");
  clearDraft();
}

function setDefaultInvoiceNumber() {
  const issueDate = dom.issueDateInput.value ? new Date(dom.issueDateInput.value) : new Date();
  const mm = String(issueDate.getMonth() + 1).padStart(2, "0");
  const yyyy = String(issueDate.getFullYear());
  const group = `${mm}.${yyyy}`;
  const seq = String(invoices.filter((inv) => toMonthKey(inv.issueDate) === group).length + 1).padStart(3, "0");
  const prefix = sanitizeInvoicePrefix(settings.invoicePrefix || "FV");
  dom.invoiceNumberInput.value = `${prefix}/${mm}/${yyyy}/${seq}`;
}

function sanitizeInvoicePrefix(prefix) {
  const safe = String(prefix || "FV").trim().toUpperCase().replaceAll(" ", "");
  return safe || "FV";
}

function copyLastInvoiceToForm() {
  if (invoices.length === 0) {
    alert("Brak zapisanych faktur do skopiowania.");
    return;
  }

  const last = invoices[0];
  fillFormFromInvoice(last, { newDates: true, keepNumber: false });
  dom.ksefStatusInput.value = "DO_WYSYLKI";
  dom.paymentStatusInput.value = "NIEOPLACONA";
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

  fillFormFromInvoice(match, { newDates: false, keepNumber: true, onlyItemsAndNotes: true });
  calculateTotals();
}

function fillFormFromInvoice(invoice, options = {}) {
  const { newDates = false, keepNumber = false, onlyItemsAndNotes = false } = options;

  if (!onlyItemsAndNotes) {
    fillBuyerIntoForm(invoice.buyer || {});

    if (invoice.sellerId) {
      setActiveSeller(invoice.sellerId);
    }

    dom.paymentMethodInput.value = invoice.paymentMethod || settings.defaultPaymentMethod || "PRZELEW";
    dom.paymentStatusInput.value = invoice.paymentStatus || "NIEOPLACONA";
    dom.currencyInput.value = invoice.currency || settings.defaultCurrency || "PLN";
    dom.ksefStatusInput.value = invoice.ksefStatus || "DO_WYSYLKI";

    if (newDates) {
      setInitialInvoiceDates();
      setDefaultInvoiceNumber();
    } else {
      dom.issueDateInput.value = invoice.issueDate || dom.issueDateInput.value;
      dom.serviceEndDateInput.value = invoice.serviceEndDate || dom.serviceEndDateInput.value;
      const dueByAgreement = invoice.dueByAgreement === true || !invoice.dueDate;
      dom.dueByAgreementInput.checked = dueByAgreement;
      dom.dueDateInput.value = dueByAgreement ? "" : (invoice.dueDate || dom.dueDateInput.value);
      syncDueDateMode();
    }

    if (keepNumber) {
      dom.invoiceNumberInput.value = invoice.invoiceNumber || dom.invoiceNumberInput.value;
    }
  }

  dom.noteInput.value = invoice.note || "";
  dom.tagsInput.value = Array.isArray(invoice.tags) ? invoice.tags.join(", ") : "";
  dom.internalNoteInput.value = invoice.internalNote || "";

  const invoiceItems = Array.isArray(invoice.items) && invoice.items.length > 0
    ? invoice.items
    : (invoice.item ? [invoice.item] : []);

  dom.invoiceItemsRows.innerHTML = "";
  invoiceItems.forEach((item) => addItemRow(item));
  ensureAtLeastOneInvoiceRow();
}

function ensureAtLeastOneInvoiceRow() {
  if (dom.invoiceItemsRows.children.length === 0) {
    addItemRow({ name: "", quantity: 1, unit: "szt.", unitNet: 0, vatType: "ZW" });
  }
}

function addItemRow(item) {
  const row = dom.invoiceItemRowTemplate.content.firstElementChild.cloneNode(true);
  row.dataset.rowId = createId();

  const normalized = normalizeInvoiceItem(item || {});
  row.querySelector(".item-name").value = normalized.name;
  row.querySelector(".item-qty").value = String(normalized.quantity || 1);
  row.querySelector(".item-unit").value = normalized.unit || "szt.";
  row.querySelector(".item-net").value = toFixed2(normalized.unitNet);
  row.querySelector(".item-vat").value = normalized.vatType || "ZW";

  row.querySelector(".remove-item-row-btn").addEventListener("click", () => {
    if (dom.invoiceItemsRows.children.length === 1) {
      alert("Faktura musi mieć przynajmniej jedną pozycję.");
      return;
    }
    row.remove();
    calculateTotals();
    scheduleDraftSave();
  });

  dom.invoiceItemsRows.appendChild(row);
}

function collectItemRows() {
  const rows = Array.from(dom.invoiceItemsRows.querySelectorAll(".invoice-row"));
  const items = rows.map((row) => {
    const name = row.querySelector(".item-name").value.trim();
    const quantity = Math.max(1, toNumber(row.querySelector(".item-qty").value));
    const unit = row.querySelector(".item-unit").value.trim() || "szt.";
    const unitNet = toNumber(row.querySelector(".item-net").value);
    const vatType = row.querySelector(".item-vat").value;

    return normalizeInvoiceItem({ id: row.dataset.rowId || createId(), name, quantity, unit, unitNet, vatType });
  });

  return items;
}

function calculateTotals() {
  const items = collectItemRows();
  const totals = calculateTotalsForItems(items);

  dom.sumNet.textContent = formatMoney(totals.net, dom.currencyInput.value || "PLN");
  dom.sumVat.textContent = formatMoney(totals.vat, dom.currencyInput.value || "PLN");
  dom.sumGross.textContent = formatMoney(totals.gross, dom.currencyInput.value || "PLN");

  dom.vatSummary.innerHTML = "";
  Object.keys(totals.vatSummary)
    .sort((a, b) => (a === "ZW" ? 1 : b === "ZW" ? -1 : Number(b) - Number(a)))
    .forEach((rate) => {
      const value = totals.vatSummary[rate];
      const chip = document.createElement("span");
      chip.className = "vat-summary-chip";
      const label = rate === "ZW" ? "ZW" : `${rate}%`;
      chip.textContent = `${label}: netto ${formatMoney(value.net, dom.currencyInput.value || "PLN")} / VAT ${formatMoney(value.vat, dom.currencyInput.value || "PLN")}`;
      dom.vatSummary.appendChild(chip);
    });

  return totals;
}

function calculateTotalsForItems(items) {
  const vatSummary = {};

  let net = 0;
  let vat = 0;

  items.forEach((item) => {
    const lineNet = toNumber(item.quantity) * toNumber(item.unitNet);
    const vatRate = item.vatType === "ZW" ? 0 : toNumber(item.vatType) / 100;
    const lineVat = lineNet * vatRate;

    net += lineNet;
    vat += lineVat;

    if (!vatSummary[item.vatType]) {
      vatSummary[item.vatType] = { net: 0, vat: 0 };
    }
    vatSummary[item.vatType].net += lineNet;
    vatSummary[item.vatType].vat += lineVat;
  });

  return {
    net,
    vat,
    gross: net + vat,
    vatSummary,
  };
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

  const items = collectItemRows();
  if (items.some((item) => !item.name)) {
    alert("Każda pozycja faktury musi mieć nazwę.");
    return;
  }

  const totals = calculateTotalsForItems(items);
  const dueByAgreement = isDueByAgreement();
  const dueDateValue = dueByAgreement ? "" : dom.dueDateInput.value;
  if (!dueByAgreement && !dueDateValue) {
    alert("Uzupełnij termin płatności albo zaznacz opcję 'zgodnie z umową'.");
    return;
  }

  const invoice = {
    id: createId(),
    invoiceNumber: dom.invoiceNumberInput.value.trim(),
    issueDate: dom.issueDateInput.value,
    serviceEndDate: dom.serviceEndDateInput.value,
    dueDate: dueDateValue,
    dueByAgreement,
    ksefStatus: dom.ksefStatusInput.value,
    paymentMethod: dom.paymentMethodInput.value,
    paymentStatus: dom.paymentStatusInput.value,
    sellerId: seller.id,
    seller,
    buyer,
    item: items[0],
    items,
    note: dom.noteInput.value.trim(),
    internalNote: dom.internalNoteInput.value.trim(),
    tags: parseTags(dom.tagsInput.value),
    currency: dom.currencyInput.value,
    totals,
    vatSummary: totals.vatSummary,
    monthGroup: toMonthKey(dom.issueDateInput.value),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ksefReferenceNumber: "",
    upoNumber: "",
  };

  const errors = validateInvoiceForKsef(invoice);
  if (errors.length > 0 && !confirm(`Faktura ma braki dla KSeF:\n- ${errors.join("\n- ")}\n\nZapisać mimo to?`)) {
    return;
  }

  invoices.unshift(invoice);
  saveInvoices();

  rememberBuyer(buyer);
  items.forEach((item) => rememberItemPreset(item.name));

  renderAll();
  showPreview(invoice);
  resetFormForNewInvoice();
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

  records.forEach((record) => downloadCostPdfRecord(record));
}

function onSellerSearch() {
  const query = dom.sellerSearchInput.value.trim().toLowerCase();
  if (!query) {
    dom.sellerSuggestions.hidden = true;
    setSellerLookupStatus("");
    return;
  }

  setSellerLookupStatus("");
  const matches = findLocalSellerMatches(query);
  renderSellerSuggestions(matches, []);
}

function findLocalSellerMatches(query) {
  return sellers.filter((seller) => searchSeller(seller, query)).slice(0, 10);
}

function renderSellerSuggestions(localMatches, onlineCandidates) {
  dom.sellerSuggestions.innerHTML = "";
  localMatches.forEach((seller) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `${seller.name} | NIP: ${seller.nip || "-"}`;
    btn.addEventListener("click", () => {
      setActiveSeller(seller.id);
      dom.sellerSearchInput.value = seller.name;
      dom.sellerSuggestions.hidden = true;
      scheduleDraftSave();
    });
    dom.sellerSuggestions.appendChild(btn);
  });

  (onlineCandidates || []).forEach((candidate) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `[online] ${candidate.name || "(brak nazwy)"} | ${candidate.nip ? `NIP: ${candidate.nip}` : `KRS: ${candidate.krs || "-"}`} | ${candidate.address || candidate.city || "-"}`;
    btn.addEventListener("click", async () => {
      dom.sellerSuggestions.hidden = true;
      try {
        await applyOnlineSellerCandidate(candidate);
      } catch (error) {
        setSellerLookupStatus(`Nie udało się pobrać danych: ${error && error.message ? error.message : "nieznany błąd"}`);
      }
    });
    dom.sellerSuggestions.appendChild(btn);
  });

  if (localMatches.length === 0 && (!onlineCandidates || onlineCandidates.length === 0)) {
    dom.sellerSuggestions.hidden = true;
    return;
  }

  dom.sellerSuggestions.hidden = false;
}

async function onSellerOnlineLookupFromMain() {
  const query = dom.sellerSearchInput.value.trim();
  await runSellerOnlineLookup(query);
}

async function onSellerOnlineLookupFromForm() {
  const query = dom.sellerNip.value.trim() || dom.sellerName.value.trim() || dom.sellerAddress.value.trim();
  if (query) {
    dom.sellerSearchInput.value = query;
  }
  await runSellerOnlineLookup(query);
}

async function runSellerOnlineLookup(rawQuery) {
  const query = String(rawQuery || "").trim();
  if (!query) {
    alert("Podaj NIP, REGON albo fragment nazwy sprzedawcy.");
    return;
  }

  if (sellerLookupInProgress) return;
  sellerLookupInProgress = true;
  dom.sellerOnlineLookupBtn.disabled = true;
  dom.sellerFormOnlineLookupBtn.disabled = true;
  setSellerLookupStatus("Szukanie danych sprzedawcy w rejestrach online...");

  try {
    const onlineCandidates = await findSellerOnlineCandidates(query);
    const localMatches = findLocalSellerMatches(query.toLowerCase());

    if (onlineCandidates.length === 0) {
      setSellerLookupStatus("Brak wyników online. Sprawdź zapytanie lub spróbuj innej frazy.");
      renderSellerSuggestions(localMatches, []);
      return;
    }

    if (onlineCandidates.length === 1) {
      await applyOnlineSellerCandidate(onlineCandidates[0]);
      return;
    }

    renderSellerSuggestions(localMatches, onlineCandidates);
    setSellerLookupStatus(`Znaleziono ${onlineCandidates.length} wyników online. Wybierz właściwy podmiot z listy.`);
  } catch (error) {
    setSellerLookupStatus(`Błąd wyszukiwania online: ${error && error.message ? error.message : "nieznany błąd"}`);
  } finally {
    sellerLookupInProgress = false;
    dom.sellerOnlineLookupBtn.disabled = false;
    dom.sellerFormOnlineLookupBtn.disabled = false;
  }
}

function setSellerLookupStatus(message) {
  dom.sellerLookupStatus.textContent = message || "";
}

async function findSellerOnlineCandidates(query) {
  const digits = extractDigits(query);
  if (digits.length === 10) {
    const candidate = await lookupSellerByNipFromMf(digits);
    if (candidate) return [candidate];
    return await searchKrsCandidates({ nip: digits, originalQuery: query });
  }

  if (digits.length === 9 || digits.length === 14) {
    const candidate = await lookupSellerByRegonFromMf(digits);
    if (candidate) return [candidate];
    return await searchKrsCandidates({ regon: digits, originalQuery: query });
  }

  if (query.length < 3) {
    throw new Error("wpisz minimum 3 znaki nazwy lub pełny NIP/REGON");
  }

  return await searchKrsCandidates({ name: query, originalQuery: query });
}

async function lookupSellerByNipFromMf(nip) {
  const dateStr = toDateInput(new Date());
  const response = await fetch(`${SELLER_LOOKUP.mfApiBase}/search/nip/${encodeURIComponent(nip)}?date=${dateStr}`, { mode: "cors" });
  if (!response.ok) throw new Error(`API MF HTTP ${response.status}`);
  const payload = await response.json();
  const subject = payload && payload.result && payload.result.subject;
  if (!subject || !subject.name) return null;

  return {
    source: "MF",
    name: subject.name || "",
    nip: subject.nip || nip,
    regon: subject.regon || "",
    address: subject.workingAddress || subject.residenceAddress || "",
    city: "",
  };
}

async function lookupSellerByRegonFromMf(regon) {
  const dateStr = toDateInput(new Date());
  const response = await fetch(`${SELLER_LOOKUP.mfApiBase}/search/regon/${encodeURIComponent(regon)}?date=${dateStr}`, { mode: "cors" });
  if (!response.ok) return null;
  const payload = await response.json();
  const subject = payload && payload.result && payload.result.subject;
  if (!subject || !subject.name) return null;

  return {
    source: "MF",
    name: subject.name || "",
    nip: subject.nip || "",
    regon: subject.regon || regon,
    address: subject.workingAddress || subject.residenceAddress || "",
    city: "",
  };
}

async function searchKrsCandidates(params) {
  const nameQuery = params.name ? sanitizeKrsNameQuery(params.name) : null;
  if (params.name && nameQuery.length < 3) {
    throw new Error("dla wyszukiwania po nazwie podaj minimum 3 znaki");
  }

  const payload = {
    rejestr: ["P", "S"],
    podmiot: {
      krs: null,
      nip: params.nip || null,
      regon: params.regon || null,
      nazwa: nameQuery || null,
      wojewodztwo: null,
      powiat: null,
      gmina: null,
      miejscowosc: null,
      dokladnaNazwa: false,
    },
    status: {
      czyOpp: null,
      czyWpisDotyczacyPostepowaniaUpadlosciowego: null,
      dataPrzyznaniaStatutuOppOd: null,
      dataPrzyznaniaStatutuOppDo: null,
    },
    paginacja: {
      liczbaElementowNaStronie: 10,
      maksymalnaLiczbaWynikow: 100,
      numerStrony: 1,
    },
  };

  const tokenTimestamp = toUtcTimestamp(new Date());
  const krsForToken = "0000000000";
  const apiKeyToken = createKrsApiToken(krsForToken, tokenTimestamp);
  const response = await fetch(`${SELLER_LOOKUP.krsSearchBase}/wyszukiwarka/krs`, {
    method: "POST",
    mode: "cors",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": SELLER_LOOKUP.krsXApiKey,
      apiKey: apiKeyToken,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`API KRS HTTP ${response.status}`);
  }

  const data = await response.json();
  const list = Array.isArray(data && data.listaPodmiotow) ? data.listaPodmiotow : [];
  return list.slice(0, 10).map((row) => ({
    source: "KRS",
    krs: String(row.numer || "").padStart(10, "0"),
    typRejestru: row.typRejestru || "P",
    name: row.nazwa || "",
    city: row.miejscowosc || "",
    nip: "",
    regon: "",
    address: row.miejscowosc || "",
  }));
}

async function applyOnlineSellerCandidate(candidate) {
  const full = candidate && candidate.source === "KRS"
    ? await hydrateKrsSellerCandidate(candidate)
    : candidate;
  if (!full) {
    setSellerLookupStatus("Nie udało się pobrać pełnych danych podmiotu.");
    return;
  }

  const existing = findExistingSeller(full);
  if (existing) {
    fillSellerForm(existing);
    setActiveSeller(existing.id);
    dom.sellerSearchInput.value = existing.name || "";
    setSellerLookupStatus("Znaleziono i ustawiono istniejącego sprzedawcę z bazy lokalnej.");
    return;
  }

  fillSellerForm({
    id: "",
    name: full.name || "",
    nip: full.nip || "",
    regon: full.regon || "",
    address: full.address || "",
    bank: "",
    email: "",
  });
  dom.sellerSearchInput.value = full.name || "";
  setSellerLookupStatus("Dane pobrane online. Kliknij „Zapisz sprzedawcę”, aby dodać go do listy.");
}

function findExistingSeller(candidate) {
  const normalizedNip = normalizeDigits(candidate.nip);
  const normalizedRegon = normalizeDigits(candidate.regon);
  return sellers.find((seller) => {
    const sellerNip = normalizeDigits(seller.nip);
    const sellerRegon = normalizeDigits(seller.regon);
    if (normalizedNip && sellerNip && normalizedNip === sellerNip) return true;
    if (normalizedRegon && sellerRegon && normalizedRegon === sellerRegon) return true;
    return normalizeText(seller.name) === normalizeText(candidate.name) && normalizeText(seller.address) === normalizeText(candidate.address);
  }) || null;
}

async function hydrateKrsSellerCandidate(candidate) {
  if (!candidate.krs) return candidate;
  const rejestr = candidate.typRejestru === "S" ? "S" : "P";
  const response = await fetch(`${SELLER_LOOKUP.krsOpenApiBase}/OdpisAktualny/${encodeURIComponent(candidate.krs)}?rejestr=${rejestr}&format=json`, {
    mode: "cors",
  });
  if (!response.ok) return candidate;

  const payload = await response.json();
  const data = payload && payload.odpis && payload.odpis.dane && payload.odpis.dane.dzial1;
  const podmiot = data && data.danePodmiotu ? data.danePodmiotu : {};
  const ident = podmiot.identyfikatory || {};
  const addressData = data && data.siedzibaIAdres && data.siedzibaIAdres.adres ? data.siedzibaIAdres.adres : {};
  const formattedAddress = formatKrsAddress(addressData);

  return {
    ...candidate,
    name: podmiot.nazwa || candidate.name || "",
    nip: ident.nip || candidate.nip || "",
    regon: ident.regon || candidate.regon || "",
    address: formattedAddress || candidate.address || candidate.city || "",
  };
}

function formatKrsAddress(addressData) {
  if (!addressData || typeof addressData !== "object") return "";
  const streetName = [addressData.ulica, addressData.nrDomu, addressData.nrLokalu].filter(Boolean).join(" ");
  const cityLine = [addressData.kodPocztowy, addressData.miejscowosc].filter(Boolean).join(" ");
  const country = addressData.kraj || "";
  return [streetName, cityLine, country].filter(Boolean).join(", ");
}

function extractDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function sanitizeKrsNameQuery(value) {
  return String(value || "")
    .replace(/[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeDigits(value) {
  return extractDigits(value);
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function toUtcTimestamp(date) {
  const d = new Date(date);
  const yyyy = String(d.getUTCFullYear()).padStart(4, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mi = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}`;
}

function createKrsApiToken(krs, timestamp) {
  const normalizedKrs = String(krs || "0").padStart(10, "0").slice(-10);
  const ts = String(timestamp || "").replace(/[-:T]/g, "");
  if (ts.length !== 14) throw new Error("Nieprawidłowy znacznik czasu API KRS.");

  const buffer = Array.from({ length: 512 }, () => String(Math.floor(Math.random() * 10)));
  for (let i = 508; i < 512; i += 1) buffer[i] = "0";

  KRS_TOKEN_POSITIONS.krs.forEach((pos, idx) => {
    buffer[pos] = normalizedKrs[idx];
  });
  KRS_TOKEN_POSITIONS.timestamp.forEach((pos, idx) => {
    buffer[pos] = ts[idx];
  });

  const shift = Math.floor(Math.random() * 9) + 1;
  buffer[KRS_TOKEN_POSITIONS.shiftMarker] = String(shift);

  KRS_TOKEN_POSITIONS.checksum.forEach((pos) => {
    for (let i = buffer.length - 1; i > pos; i -= 1) {
      buffer[i] = buffer[i - 1];
    }
    buffer[pos] = "0";
  });

  const checksum = String(buffer.reduce((sum, digit) => sum + toNumber(digit), 0)).padStart(4, "0");
  KRS_TOKEN_POSITIONS.checksum.forEach((pos, idx) => {
    buffer[pos] = checksum[idx];
  });

  rotateArrayRight(buffer, shift);
  return buffer.join("");
}

function rotateArrayRight(values, shift) {
  const len = values.length;
  const offset = shift % len;
  if (offset === 0) return;
  const copy = values.slice();
  for (let i = 0; i < len; i += 1) {
    values[(i + offset) % len] = copy[i];
  }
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
    NIP: ${escapeHtml(seller.nip || "-")} | REGON: ${escapeHtml(seller.regon || "-")}<br />
    ${escapeHtml(seller.address || "")}<br />
    Konto: ${escapeHtml(seller.bank || "-")}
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
  setSellerLookupStatus("");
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
    setBuyerLookupStatus("");
    return;
  }

  setBuyerLookupStatus("");
  const localMatches = findLocalBuyerMatches(query);
  renderBuyerSuggestions(localMatches, []);
}

function findLocalBuyerMatches(query) {
  return buyers.filter((buyer) => searchBuyer(buyer, query)).slice(0, 10);
}

function renderBuyerSuggestions(localMatches, onlineCandidates) {
  dom.buyerSuggestions.innerHTML = "";
  localMatches.forEach((buyer) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `${buyer.name} | NIP: ${buyer.nip || "-"} | REGON: ${buyer.regon || "-"}`;
    btn.addEventListener("click", () => fillBuyerIntoForm(buyer));
    dom.buyerSuggestions.appendChild(btn);
  });

  (onlineCandidates || []).forEach((candidate) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.textContent = `[online] ${candidate.name || "(brak nazwy)"} | ${candidate.nip ? `NIP: ${candidate.nip}` : `KRS: ${candidate.krs || "-"}`} | ${candidate.address || candidate.city || "-"}`;
    btn.addEventListener("click", async () => {
      dom.buyerSuggestions.hidden = true;
      try {
        await applyOnlineBuyerCandidate(candidate);
      } catch (error) {
        setBuyerLookupStatus(`Nie udało się pobrać danych: ${error && error.message ? error.message : "nieznany błąd"}`);
      }
    });
    dom.buyerSuggestions.appendChild(btn);
  });

  if (localMatches.length === 0 && (!onlineCandidates || onlineCandidates.length === 0)) {
    dom.buyerSuggestions.hidden = true;
    return;
  }

  dom.buyerSuggestions.hidden = false;
}

async function onBuyerOnlineLookupFromMain() {
  const query = dom.buyerSearchInput.value.trim();
  await runBuyerOnlineLookup(query);
}

async function onBuyerOnlineLookupFromForm() {
  const query = dom.buyerNipInput.value.trim()
    || dom.buyerNameInput.value.trim()
    || dom.buyerAddressInput.value.trim();
  if (query) {
    dom.buyerSearchInput.value = query;
  }
  await runBuyerOnlineLookup(query);
}

async function runBuyerOnlineLookup(rawQuery) {
  const query = String(rawQuery || "").trim();
  if (!query) {
    alert("Podaj NIP, REGON albo fragment nazwy nabywcy.");
    return;
  }

  if (buyerLookupInProgress) return;
  buyerLookupInProgress = true;
  dom.buyerOnlineLookupBtn.disabled = true;
  dom.buyerFormOnlineLookupBtn.disabled = true;
  setBuyerLookupStatus("Szukanie danych nabywcy w rejestrach online...");

  try {
    const onlineCandidates = await findBuyerOnlineCandidates(query);
    const localMatches = findLocalBuyerMatches(query.toLowerCase());

    if (onlineCandidates.length === 0) {
      setBuyerLookupStatus("Brak wyników online. Sprawdź zapytanie lub spróbuj innej frazy.");
      renderBuyerSuggestions(localMatches, []);
      return;
    }

    if (onlineCandidates.length === 1) {
      await applyOnlineBuyerCandidate(onlineCandidates[0]);
      return;
    }

    renderBuyerSuggestions(localMatches, onlineCandidates);
    setBuyerLookupStatus(`Znaleziono ${onlineCandidates.length} wyników online. Wybierz właściwy podmiot z listy.`);
  } catch (error) {
    setBuyerLookupStatus(`Błąd wyszukiwania online: ${error && error.message ? error.message : "nieznany błąd"}`);
  } finally {
    buyerLookupInProgress = false;
    dom.buyerOnlineLookupBtn.disabled = false;
    dom.buyerFormOnlineLookupBtn.disabled = false;
  }
}

function setBuyerLookupStatus(message) {
  dom.buyerLookupStatus.textContent = message || "";
}

async function findBuyerOnlineCandidates(query) {
  const digits = extractDigits(query);
  if (digits.length === 10) {
    const candidate = await lookupSellerByNipFromMf(digits);
    if (candidate) return [candidate];
    return await searchKrsCandidates({ nip: digits, originalQuery: query });
  }

  if (digits.length === 9 || digits.length === 14) {
    const candidate = await lookupSellerByRegonFromMf(digits);
    if (candidate) return [candidate];
    return await searchKrsCandidates({ regon: digits, originalQuery: query });
  }

  if (query.length < 3) {
    throw new Error("wpisz minimum 3 znaki nazwy lub pełny NIP/REGON");
  }

  return await searchKrsCandidates({ name: query, originalQuery: query });
}

async function applyOnlineBuyerCandidate(candidate) {
  const full = candidate && candidate.source === "KRS"
    ? await hydrateKrsSellerCandidate(candidate)
    : candidate;
  if (!full) {
    setBuyerLookupStatus("Nie udało się pobrać pełnych danych podmiotu.");
    return;
  }

  const existing = findExistingBuyer(full);
  if (existing) {
    fillBuyerIntoForm(existing);
    setBuyerLookupStatus("Znaleziono i ustawiono istniejącego nabywcę z bazy lokalnej.");
    return;
  }

  fillBuyerIntoForm({
    name: full.name || "",
    nip: full.nip || "",
    regon: full.regon || "",
    address: full.address || "",
  });
  setBuyerLookupStatus("Dane pobrane online. Kliknij „Zapisz nabywcę”, aby dodać go do listy.");
}

function findExistingBuyer(candidate) {
  const normalizedNip = normalizeDigits(candidate.nip);
  const normalizedRegon = normalizeDigits(candidate.regon);
  return buyers.find((buyer) => {
    const buyerNip = normalizeDigits(buyer.nip);
    const buyerRegon = normalizeDigits(buyer.regon);
    if (normalizedNip && buyerNip && normalizedNip === buyerNip) return true;
    if (normalizedRegon && buyerRegon && normalizedRegon === buyerRegon) return true;
    return normalizeText(buyer.name) === normalizeText(candidate.name) && normalizeText(buyer.address) === normalizeText(candidate.address);
  }) || null;
}

function fillBuyerIntoForm(buyer) {
  dom.buyerNameInput.value = buyer.name || "";
  dom.buyerNipInput.value = buyer.nip || "";
  dom.buyerRegonInput.value = buyer.regon || "";
  dom.buyerAddressInput.value = buyer.address || "";
  dom.buyerSearchInput.value = buyer.name || "";
  dom.buyerSuggestions.hidden = true;
  scheduleDraftSave();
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
  setBuyerLookupStatus("Nabywca zapisany lokalnie.");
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

  const overduePayments = invoices.filter((invoice) => {
    if (invoice.paymentStatus === "OPLACONA") return false;
    if (!invoice.dueDate) return false;
    return new Date(invoice.dueDate) < startOfDay(new Date());
  }).length;

  const queuePending = ksefQueue.filter((item) => item.status === "OCZEKUJE" || item.status === "BLAD").length;

  const cards = [
    { label: `Sprzedaż ${currentMonthLabel}`, value: formatMoney(sales) },
    { label: `Koszty ${currentMonthLabel}`, value: formatMoney(costs) },
    { label: "Saldo miesiąca", value: formatMoney(sales - costs) },
    { label: "Do wysyłki KSeF", value: String(pending) },
    { label: "Zaległe płatności", value: String(overduePayments) },
    { label: "Kolejka KSeF", value: String(queuePending) },
  ];

  dom.summaryCards.innerHTML = "";
  cards.forEach((card) => {
    const node = document.createElement("article");
    node.className = "summary-card";
    node.innerHTML = `<p>${escapeHtml(card.label)}</p><strong>${escapeHtml(card.value)}</strong>`;
    dom.summaryCards.appendChild(node);
  });
}

function getFilteredInvoices() {
  const monthFilter = dom.issuedMonthFilter.value.trim().toLowerCase();
  const textFilter = dom.issuedTextFilter.value.trim().toLowerCase();
  const ksefFilter = dom.issuedKsefFilter.value;
  const paymentFilter = dom.issuedPaymentFilter.value;

  return invoices.filter((invoice) => {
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
    } ${
      Array.isArray(invoice.tags) ? invoice.tags.join(" ") : ""
    }`.toLowerCase();

    const monthOk = !monthFilter || monthValue.includes(monthFilter);
    const textOk = !textFilter || text.includes(textFilter);
    const ksefOk = !ksefFilter || invoice.ksefStatus === ksefFilter;
    const paymentOk = !paymentFilter || invoice.paymentStatus === paymentFilter;

    return monthOk && textOk && ksefOk && paymentOk;
  });
}

function renderIssuedGroups() {
  const filtered = getFilteredInvoices();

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

      const paymentBadge = row.querySelector(".payment-badge");
      paymentBadge.textContent = paymentStatusLabel(invoice.paymentStatus);
      paymentBadge.className = `status-badge ${paymentStatusClass(invoice.paymentStatus)}`;

      const gross = formatMoney(toNumber(invoice.totals && invoice.totals.gross), invoice.currency || "PLN");
      row.querySelector(".inv-meta").textContent = `${invoice.buyer && invoice.buyer.name || "-"} • ${invoice.issueDate || "-"} • ${gross}`;

      row.querySelector(".preview-btn").addEventListener("click", () => showPreview(invoice));
      row.querySelector(".pdf-btn").addEventListener("click", () => printInvoice(invoice));
      row.querySelector(".status-btn").addEventListener("click", () => cycleInvoiceStatus(invoice.id));
      row.querySelector(".paid-btn").addEventListener("click", () => cyclePaymentStatus(invoice.id));
      row.querySelector(".queue-btn").addEventListener("click", () => queueInvoiceForKsef(invoice.id));
      row.querySelector(".clone-btn").addEventListener("click", () => cloneInvoiceToForm(invoice.id));
      row.querySelector(".delete-btn").addEventListener("click", () => deleteInvoice(invoice.id));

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

function renderKsefQueue() {
  dom.ksefQueueList.innerHTML = "";
  if (ksefQueue.length === 0) {
    dom.ksefQueueList.innerHTML = "<p>Brak dokumentów w kolejce KSeF.</p>";
    return;
  }

  const sorted = [...ksefQueue].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  sorted.forEach((item) => {
    const row = dom.ksefQueueItemTemplate.content.firstElementChild.cloneNode(true);
    row.querySelector(".ksef-queue-number").textContent = item.invoiceNumber || "(brak numeru)";

    const badge = row.querySelector(".ksef-queue-status");
    badge.textContent = queueStatusLabel(item.status);
    badge.className = `status-badge ${queueStatusClass(item.status)}`;

    const metaParts = [
      `Środowisko: ${item.env}`,
      `Próby: ${item.attempts}`,
      item.invoiceSnapshot && !item.invoiceId ? "Źródło: formularz roboczy" : "",
      item.lastMessage ? `Info: ${item.lastMessage}` : "",
      item.lastAttemptAt ? `Ostatnia próba: ${formatDateTime(item.lastAttemptAt)}` : "",
      item.upoNumber ? `UPO: ${item.upoNumber}` : "",
    ].filter(Boolean);
    row.querySelector(".ksef-queue-meta").textContent = metaParts.join(" • ");

    row.querySelector(".ksef-queue-send-btn").addEventListener("click", () => sendSingleQueueItem(item.id));
    row.querySelector(".ksef-queue-remove-btn").addEventListener("click", () => removeQueueItem(item.id));

    dom.ksefQueueList.appendChild(row);
  });
}

function renderKsefConfigInfo() {
  const hasBridge = Boolean(String(settings.ksefBridgeUrl || "").trim());
  const env = settings.ksefEnv || "demo";

  if (!hasBridge || env === "demo") {
    dom.ksefConfigInfo.textContent = "Tryb demo: wysyłka jest symulowana lokalnie. Aby wysyłać realnie do KSeF, ustaw URL backendu integracyjnego, obsługę podpisu/tokenu i środowisko test/prod.";
    return;
  }

  dom.ksefConfigInfo.textContent = `Tryb ${env}: aktywny backend integracyjny ${settings.ksefBridgeUrl}. Przed wysyłką upewnij się, że backend podpisuje i waliduje XML FA(2).`;
}

function cycleInvoiceStatus(invoiceId) {
  const index = invoices.findIndex((invoice) => invoice.id === invoiceId);
  if (index < 0) return;

  const current = invoices[index].ksefStatus || "DO_WYSYLKI";
  const next = statusOrder[(statusOrder.indexOf(current) + 1) % statusOrder.length];
  invoices[index].ksefStatus = next;
  invoices[index].updatedAt = new Date().toISOString();

  saveInvoices();
  renderAll();
}

function cyclePaymentStatus(invoiceId) {
  const index = invoices.findIndex((invoice) => invoice.id === invoiceId);
  if (index < 0) return;

  const current = invoices[index].paymentStatus || "NIEOPLACONA";
  const next = paymentStatusOrder[(paymentStatusOrder.indexOf(current) + 1) % paymentStatusOrder.length];
  invoices[index].paymentStatus = next;
  invoices[index].updatedAt = new Date().toISOString();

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

function deleteInvoice(invoiceId) {
  const invoice = invoices.find((entry) => entry.id === invoiceId);
  if (!invoice) return;

  if (!confirm(`Usunąć fakturę ${invoice.invoiceNumber}?`)) return;

  invoices = invoices.filter((entry) => entry.id !== invoiceId);
  ksefQueue = ksefQueue.filter((item) => item.invoiceId !== invoiceId);

  saveInvoices();
  saveKsefQueue();
  renderAll();
}

function cloneInvoiceToForm(invoiceId) {
  const invoice = invoices.find((entry) => entry.id === invoiceId);
  if (!invoice) return;

  fillFormFromInvoice(invoice, { newDates: true, keepNumber: false, onlyItemsAndNotes: false });
  dom.ksefStatusInput.value = "DO_WYSYLKI";
  dom.paymentStatusInput.value = "NIEOPLACONA";
  setDefaultInvoiceNumber();
  calculateTotals();
  activateTab("issued");
  window.scrollTo({ top: 0, behavior: "smooth" });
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
  const items = Array.isArray(invoice.items) && invoice.items.length > 0 ? invoice.items : [invoice.item];

  const rows = items.map((item, idx) => {
    const rate = item.vatType === "ZW" ? "ZW" : `${item.vatType}%`;
    const net = toNumber(item.quantity) * toNumber(item.unitNet);
    const vat = item.vatType === "ZW" ? 0 : net * (toNumber(item.vatType) / 100);
    const gross = net + vat;

    return `
      <tr>
        <td>${idx + 1}. ${escapeHtml(item.name || "")}</td>
        <td>${escapeHtml(String(item.quantity || 0))} ${escapeHtml(item.unit || "szt.")}</td>
        <td>${formatMoney(toNumber(item.unitNet), invoice.currency || "PLN")}</td>
        <td>${escapeHtml(rate)}</td>
        <td>${formatMoney(gross, invoice.currency || "PLN")}</td>
      </tr>
    `;
  }).join("");

  return `
    <article class="invoice-preview" data-id="${escapeHtml(invoice.id || "")}">
      <div class="preview-head">
        <div>
          <h3>FAKTURA ${escapeHtml(invoice.invoiceNumber || "")}</h3>
          <p><strong>Data wystawienia:</strong> ${escapeHtml(invoice.issueDate || "")}</p>
          <p><strong>Data zakończenia usługi:</strong> ${escapeHtml(invoice.serviceEndDate || "")}</p>
          <p><strong>Termin płatności:</strong> ${escapeHtml(paymentTermLabel(invoice))}</p>
          <p><strong>Status KSeF:</strong> ${escapeHtml(invoiceStatusLabel(invoice.ksefStatus))}</p>
          <p><strong>Status płatności:</strong> ${escapeHtml(paymentStatusLabel(invoice.paymentStatus))}</p>
          <p><strong>Metoda płatności:</strong> ${escapeHtml(paymentMethodLabel(invoice.paymentMethod))}</p>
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
          <p><strong>Tagi:</strong> ${escapeHtml((invoice.tags || []).join(", ") || "-")}</p>
          <p><strong>Notatka wewn.:</strong> ${escapeHtml(invoice.internalNote || "-")}</p>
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
          ${rows}
        </tbody>
      </table>

      <div class="preview-totals">
        <div>
          <p><span>Netto:</span><strong>${formatMoney(toNumber(invoice.totals && invoice.totals.net), invoice.currency || "PLN")}</strong></p>
          <p><span>VAT:</span><strong>${formatMoney(toNumber(invoice.totals && invoice.totals.vat), invoice.currency || "PLN")}</strong></p>
          <p><span>Brutto:</span><strong>${formatMoney(toNumber(invoice.totals && invoice.totals.gross), invoice.currency || "PLN")}</strong></p>
        </div>
      </div>
    </article>
  `;
}

function buildInvoiceDraftFromForm() {
  const seller = getActiveSeller();
  const items = collectItemRows();
  const totals = calculateTotalsForItems(items);
  const dueByAgreement = isDueByAgreement();

  return {
    id: createId(),
    invoiceNumber: dom.invoiceNumberInput.value.trim(),
    issueDate: dom.issueDateInput.value,
    serviceEndDate: dom.serviceEndDateInput.value,
    dueDate: dueByAgreement ? "" : dom.dueDateInput.value,
    dueByAgreement,
    ksefStatus: dom.ksefStatusInput.value,
    paymentMethod: dom.paymentMethodInput.value,
    paymentStatus: dom.paymentStatusInput.value,
    sellerId: seller ? seller.id : "",
    seller,
    buyer: {
      name: dom.buyerNameInput.value.trim(),
      nip: dom.buyerNipInput.value.trim(),
      regon: dom.buyerRegonInput.value.trim(),
      address: dom.buyerAddressInput.value.trim(),
    },
    item: items[0],
    items,
    note: dom.noteInput.value.trim(),
    internalNote: dom.internalNoteInput.value.trim(),
    tags: parseTags(dom.tagsInput.value),
    totals,
    vatSummary: totals.vatSummary,
    currency: dom.currencyInput.value,
    generatedAt: new Date().toISOString(),
  };
}

function exportCurrentToKsefJson() {
  const draft = buildInvoiceDraftFromForm();
  const payload = {
    schema: "PL_FA(2)-roboczy",
    ...draft,
  };
  downloadBlob(`${draft.invoiceNumber || "faktura"}-ksef.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

function exportCurrentToKsefXml() {
  const draft = buildInvoiceDraftFromForm();
  const xml = generateKsefXmlDraft(draft);
  downloadBlob(`${draft.invoiceNumber || "faktura"}-ksef.xml`, xml, "application/xml;charset=utf-8");
}

function generateKsefXmlDraft(invoice) {
  const items = Array.isArray(invoice.items) ? invoice.items : [];
  const lines = items.map((item, idx) => {
    const net = toNumber(item.quantity) * toNumber(item.unitNet);
    const vatRate = item.vatType === "ZW" ? 0 : toNumber(item.vatType) / 100;
    const vatAmount = net * vatRate;

    return `
      <Pozycja>
        <Lp>${idx + 1}</Lp>
        <Nazwa>${escapeXml(item.name || "")}</Nazwa>
        <Ilosc>${toFixed2(item.quantity)}</Ilosc>
        <Jednostka>${escapeXml(item.unit || "szt.")}</Jednostka>
        <CenaNetto>${toFixed2(item.unitNet)}</CenaNetto>
        <StawkaVAT>${escapeXml(item.vatType)}</StawkaVAT>
        <WartoscNetto>${toFixed2(net)}</WartoscNetto>
        <KwotaVAT>${toFixed2(vatAmount)}</KwotaVAT>
      </Pozycja>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<FakturaRobocza>
  <Naglowek>
    <Schema>PL_FA(2)-roboczy</Schema>
    <NumerFaktury>${escapeXml(invoice.invoiceNumber || "")}</NumerFaktury>
    <DataWystawienia>${escapeXml(invoice.issueDate || "")}</DataWystawienia>
    <DataZakonczeniaUslugi>${escapeXml(invoice.serviceEndDate || "")}</DataZakonczeniaUslugi>
    <TerminPlatnosci>${escapeXml(paymentTermLabel(invoice))}</TerminPlatnosci>
    <Waluta>${escapeXml(invoice.currency || "PLN")}</Waluta>
    <MetodaPlatnosci>${escapeXml(invoice.paymentMethod || "PRZELEW")}</MetodaPlatnosci>
  </Naglowek>
  <Sprzedawca>
    <Nazwa>${escapeXml(invoice.seller && invoice.seller.name || "")}</Nazwa>
    <NIP>${escapeXml(invoice.seller && invoice.seller.nip || "")}</NIP>
    <REGON>${escapeXml(invoice.seller && invoice.seller.regon || "")}</REGON>
    <Adres>${escapeXml(invoice.seller && invoice.seller.address || "")}</Adres>
  </Sprzedawca>
  <Nabywca>
    <Nazwa>${escapeXml(invoice.buyer && invoice.buyer.name || "")}</Nazwa>
    <NIP>${escapeXml(invoice.buyer && invoice.buyer.nip || "")}</NIP>
    <REGON>${escapeXml(invoice.buyer && invoice.buyer.regon || "")}</REGON>
    <Adres>${escapeXml(invoice.buyer && invoice.buyer.address || "")}</Adres>
  </Nabywca>
  <Pozycje>
${lines}
  </Pozycje>
  <Podsumowanie>
    <Netto>${toFixed2(invoice.totals && invoice.totals.net)}</Netto>
    <VAT>${toFixed2(invoice.totals && invoice.totals.vat)}</VAT>
    <Brutto>${toFixed2(invoice.totals && invoice.totals.gross)}</Brutto>
  </Podsumowanie>
  <Uwagi>${escapeXml(invoice.note || "")}</Uwagi>
</FakturaRobocza>
`;
}

function validateInvoiceForKsef(invoice) {
  const errors = [];

  if (!invoice.invoiceNumber) errors.push("brak numeru faktury");
  if (!invoice.issueDate) errors.push("brak daty wystawienia");
  if (!invoice.serviceEndDate) errors.push("brak daty zakończenia usługi");
  if (!invoice.seller || !invoice.seller.name) errors.push("brak danych sprzedawcy");
  if (!invoice.seller || !invoice.seller.nip) errors.push("brak NIP sprzedawcy");
  if (!invoice.buyer || !invoice.buyer.name) errors.push("brak nazwy nabywcy");
  if (!invoice.buyer || !invoice.buyer.address) errors.push("brak adresu nabywcy");

  if (!Array.isArray(invoice.items) || invoice.items.length === 0) {
    errors.push("brak pozycji faktury");
  } else {
    invoice.items.forEach((item, idx) => {
      if (!item.name) errors.push(`brak nazwy pozycji #${idx + 1}`);
      if (toNumber(item.quantity) <= 0) errors.push(`ilość pozycji #${idx + 1} musi być > 0`);
    });
  }

  return errors;
}

function queueCurrentInvoiceFromForm() {
  const draft = buildInvoiceDraftFromForm();
  const errors = validateInvoiceForKsef(draft);
  if (errors.length > 0) {
    alert(`Nie można dodać do kolejki. Braki:\n- ${errors.join("\n- ")}`);
    return;
  }

  const fakeInvoice = {
    ...draft,
    id: createId(),
    monthGroup: toMonthKey(draft.issueDate),
  };

  queueInvoiceBySnapshot(fakeInvoice);
  alert("Dodano roboczą fakturę do kolejki KSeF (bez zapisu do rejestru sprzedaży).");
}

function queueInvoiceForKsef(invoiceId) {
  const invoice = invoices.find((entry) => entry.id === invoiceId);
  if (!invoice) return;

  const errors = validateInvoiceForKsef(invoice);
  if (errors.length > 0) {
    alert(`Nie można dodać do kolejki. Braki:\n- ${errors.join("\n- ")}`);
    return;
  }

  const exists = ksefQueue.some((item) => item.invoiceId === invoice.id && item.status !== "UPO");
  if (exists) {
    alert("Ta faktura już jest w aktywnej kolejce KSeF.");
    return;
  }

  ksefQueue.unshift(normalizeQueueItem({
    id: createId(),
    invoiceId: invoice.id,
    invoiceNumber: invoice.invoiceNumber,
    env: settings.ksefEnv,
    status: "OCZEKUJE",
    attempts: 0,
    lastMessage: "",
    createdAt: new Date().toISOString(),
  }));

  saveKsefQueue();
  renderAll();
}

function queueInvoiceBySnapshot(invoice) {
  ksefQueue.unshift(normalizeQueueItem({
    id: createId(),
    invoiceId: "",
    invoiceNumber: invoice.invoiceNumber,
    env: settings.ksefEnv,
    status: "OCZEKUJE",
    attempts: 0,
    lastMessage: "Wersja robocza z formularza",
    createdAt: new Date().toISOString(),
    invoiceSnapshot: invoice,
  }));
  saveKsefQueue();
  renderAll();
}

async function sendEntireKsefQueue() {
  const targets = ksefQueue.filter((item) => item.status === "OCZEKUJE" || item.status === "BLAD");
  if (targets.length === 0) {
    alert("Brak dokumentów do wysyłki w kolejce.");
    return;
  }

  for (const item of targets) {
    await sendSingleQueueItem(item.id);
  }

  renderAll();
}

async function sendSingleQueueItem(queueId) {
  const queueIndex = ksefQueue.findIndex((item) => item.id === queueId);
  if (queueIndex < 0) return;

  const queueItem = ksefQueue[queueIndex];
  const invoiceFromStore = invoices.find((entry) => entry.id === queueItem.invoiceId);
  const invoice = invoiceFromStore || (queueItem.invoiceSnapshot ? normalizeInvoiceRecord(queueItem.invoiceSnapshot) : null);

  if (!invoice) {
    ksefQueue[queueIndex] = {
      ...queueItem,
      status: "BLAD",
      attempts: queueItem.attempts + 1,
      lastAttemptAt: new Date().toISOString(),
      lastMessage: "Brak faktury w rejestrze (możliwie usunięta)",
    };
    saveKsefQueue();
    renderAll();
    return;
  }

  const errors = validateInvoiceForKsef(invoice);
  if (errors.length > 0) {
    ksefQueue[queueIndex] = {
      ...queueItem,
      status: "BLAD",
      attempts: queueItem.attempts + 1,
      lastAttemptAt: new Date().toISOString(),
      lastMessage: `Braki: ${errors.join(", ")}`,
    };
    saveKsefQueue();
    renderAll();
    return;
  }

  ksefQueue[queueIndex] = {
    ...queueItem,
    status: "PRZETWARZANIE",
    attempts: queueItem.attempts + 1,
    lastAttemptAt: new Date().toISOString(),
    lastMessage: "Przetwarzanie...",
  };
  saveKsefQueue();
  renderAll();

  const result = await sendInvoiceToKsef(invoice);

  if (result.ok) {
    const finalStatus = result.upoNumber ? "UPO" : "WYSLANA";

    ksefQueue[queueIndex] = {
      ...ksefQueue[queueIndex],
      status: finalStatus,
      lastMessage: result.message,
      upoNumber: result.upoNumber || "",
      ksefReferenceNumber: result.ksefReferenceNumber || "",
      lastAttemptAt: new Date().toISOString(),
    };

    if (invoiceFromStore) {
      const invIndex = invoices.findIndex((entry) => entry.id === invoice.id);
      if (invIndex >= 0) {
        invoices[invIndex].ksefStatus = result.upoNumber ? "UPO" : "WYSLANA";
        invoices[invIndex].upoNumber = result.upoNumber || invoices[invIndex].upoNumber || "";
        invoices[invIndex].ksefReferenceNumber = result.ksefReferenceNumber || invoices[invIndex].ksefReferenceNumber || "";
        invoices[invIndex].updatedAt = new Date().toISOString();
      }
    }

    saveInvoices();
    saveKsefQueue();
    renderAll();
    return;
  }

  ksefQueue[queueIndex] = {
    ...ksefQueue[queueIndex],
    status: "BLAD",
    lastMessage: result.message || "Błąd wysyłki",
    lastAttemptAt: new Date().toISOString(),
  };
  saveKsefQueue();
  renderAll();
}

async function sendInvoiceToKsef(invoice) {
  const payload = {
    env: settings.ksefEnv,
    credentialHint: settings.ksefCredentialHint,
    xml: generateKsefXmlDraft(invoice),
    invoice,
  };

  const bridge = String(settings.ksefBridgeUrl || "").trim();
  const isDemo = settings.ksefEnv === "demo" || !bridge;

  if (isDemo) {
    await wait(700);
    const ref = `KSEF-${new Date().getFullYear()}-${Math.floor(Math.random() * 900000 + 100000)}`;
    const upo = `UPO-${Math.floor(Math.random() * 900000 + 100000)}`;
    return {
      ok: true,
      message: "Wysłano w trybie demo (symulacja).",
      ksefReferenceNumber: ref,
      upoNumber: upo,
    };
  }

  try {
    const response = await fetch(bridge, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `Błąd HTTP ${response.status}`,
      };
    }

    const body = await response.json().catch(() => ({}));

    if (!body || body.ok !== true) {
      return {
        ok: false,
        message: body && body.message ? body.message : "Backend zwrócił brak potwierdzenia.",
      };
    }

    return {
      ok: true,
      message: body.message || "Wysłano do KSeF przez backend.",
      ksefReferenceNumber: body.ksefReferenceNumber || "",
      upoNumber: body.upoNumber || "",
    };
  } catch (error) {
    return {
      ok: false,
      message: `Błąd połączenia z backendem: ${error && error.message ? error.message : "nieznany"}`,
    };
  }
}

function removeQueueItem(queueId) {
  ksefQueue = ksefQueue.filter((item) => item.id !== queueId);
  saveKsefQueue();
  renderAll();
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
  const text = String(value || "").trim();
  if (!text) return;

  if (!itemPresets.some((entry) => entry.toLowerCase() === text.toLowerCase())) {
    itemPresets.unshift(text);
    if (itemPresets.length > 60) itemPresets = itemPresets.slice(0, 60);
    saveItemPresets();
    renderItemPresets();
  }
}

function onSaveSettings() {
  settings = {
    invoicePrefix: sanitizeInvoicePrefix(dom.settingInvoicePrefix.value),
    dueDays: clamp(toNumber(dom.settingDueDays.value), 1, 90),
    defaultCurrency: dom.settingDefaultCurrency.value,
    defaultPaymentMethod: dom.settingDefaultPaymentMethod.value,
    ksefEnv: dom.settingKsefEnv.value,
    ksefBridgeUrl: String(dom.settingKsefBridgeUrl.value || "").trim(),
    ksefCredentialHint: String(dom.settingKsefCredentialHint.value || "").trim(),
  };

  saveSettings();
  applySettingsToFormDefaults();
  setDueDateFromIssueDate(dom.issueDateInput.value);
  setDefaultInvoiceNumber();
  renderKsefConfigInfo();

  alert("Zapisano ustawienia.");
}

function onSettingsPreviewInput() {
  renderKsefConfigInfo();
}

function renderSettingsForm() {
  dom.settingInvoicePrefix.value = settings.invoicePrefix || "FV";
  dom.settingDueDays.value = String(clamp(toNumber(settings.dueDays), 1, 90));
  dom.settingDefaultCurrency.value = settings.defaultCurrency || "PLN";
  dom.settingDefaultPaymentMethod.value = settings.defaultPaymentMethod || "PRZELEW";
  dom.settingKsefEnv.value = settings.ksefEnv || "demo";
  dom.settingKsefBridgeUrl.value = settings.ksefBridgeUrl || "";
  dom.settingKsefCredentialHint.value = settings.ksefCredentialHint || "";
}

function exportIssuedCsv() {
  const filtered = getFilteredInvoices();
  if (filtered.length === 0) {
    alert("Brak danych do eksportu CSV dla wybranego filtra.");
    return;
  }

  const rows = [
    [
      "Numer",
      "Data wystawienia",
      "Data usługi",
      "Termin płatności",
      "Nabywca",
      "NIP nabywcy",
      "Brutto",
      "Waluta",
      "Status płatności",
      "Status KSeF",
      "Tagi",
    ],
  ];

  filtered.forEach((invoice) => {
    rows.push([
      invoice.invoiceNumber,
      invoice.issueDate,
      invoice.serviceEndDate,
      paymentTermLabel(invoice),
      invoice.buyer && invoice.buyer.name || "",
      invoice.buyer && invoice.buyer.nip || "",
      toFixed2(toNumber(invoice.totals && invoice.totals.gross)),
      invoice.currency || "PLN",
      paymentStatusLabel(invoice.paymentStatus),
      invoiceStatusLabel(invoice.ksefStatus),
      (invoice.tags || []).join("|"),
    ]);
  });

  const csv = rows.map((row) => row.map(csvEscape).join(";")).join("\n");
  const monthPart = sanitizeFilename(dom.issuedMonthFilter.value || "sprzedaz");
  downloadBlob(`rejestr-sprzedazy-${monthPart || "filtr"}.csv`, csv, "text/csv;charset=utf-8");
}

function bulkQueueFilteredInvoices() {
  const filtered = getFilteredInvoices().filter((invoice) => invoice.ksefStatus === "DO_WYSYLKI");
  if (filtered.length === 0) {
    alert("Brak faktur ze statusem 'Do wysyłki' w aktualnym filtrze.");
    return;
  }

  let added = 0;
  filtered.forEach((invoice) => {
    const exists = ksefQueue.some((item) => item.invoiceId === invoice.id && item.status !== "UPO");
    if (exists) return;

    ksefQueue.unshift(normalizeQueueItem({
      id: createId(),
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      env: settings.ksefEnv,
      status: "OCZEKUJE",
      attempts: 0,
      createdAt: new Date().toISOString(),
      lastMessage: "Dodano zbiorczo",
    }));
    added += 1;
  });

  saveKsefQueue();
  renderAll();
  alert(`Dodano ${added} faktur do kolejki.`);
}

function exportBackup() {
  const payload = {
    exportedAt: new Date().toISOString(),
    appVersion: "v4",
    settings,
    sellers,
    buyers,
    invoices,
    costInvoices,
    itemPresets,
    ksefQueue,
  };

  downloadBlob(`backup-faktury-${toDateInput(new Date())}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

async function importBackupFromFile() {
  const file = dom.importBackupInput.files && dom.importBackupInput.files[0];
  if (!file) {
    alert("Wskaż plik backupu JSON.");
    return;
  }

  if (!confirm("Import zastąpi obecne dane aplikacji. Kontynuować?")) {
    return;
  }

  try {
    const text = await file.text();
    const data = JSON.parse(text);

    invoices = Array.isArray(data.invoices) ? data.invoices.map(normalizeInvoiceRecord) : [];
    costInvoices = Array.isArray(data.costInvoices) ? data.costInvoices : [];
    sellers = mergeSellers(defaultSellers, Array.isArray(data.sellers) ? data.sellers : []);
    buyers = mergeBuyers(defaultBuyers, Array.isArray(data.buyers) ? data.buyers : []);
    itemPresets = mergePresets(defaultItemPresets, Array.isArray(data.itemPresets) ? data.itemPresets : []);
    settings = { ...defaultSettings, ...(data.settings || {}) };
    ksefQueue = Array.isArray(data.ksefQueue) ? data.ksefQueue.map(normalizeQueueItem) : [];

    if (!sellers.some((seller) => seller.id === activeSellerId)) {
      activeSellerId = sellers[0] ? sellers[0].id : "";
    }

    saveInvoices();
    saveCostInvoices();
    saveSellers();
    saveBuyers();
    saveItemPresets();
    saveSettings();
    saveKsefQueue();
    saveActiveSeller();

    renderItemPresets();
    renderSettingsForm();
    renderAll();

    dom.importBackupInput.value = "";
    alert("Import zakończony.");
  } catch (error) {
    alert(`Nie udało się zaimportować backupu: ${error && error.message ? error.message : "nieznany błąd"}`);
  }
}

function scheduleDraftSave() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(saveDraft, 220);
}

function saveDraft() {
  const seller = getActiveSeller();
  const draft = {
    issueDate: dom.issueDateInput.value,
    serviceEndDate: dom.serviceEndDateInput.value,
    dueDate: dom.dueDateInput.value,
    dueByAgreement: isDueByAgreement(),
    invoiceNumber: dom.invoiceNumberInput.value,
    ksefStatus: dom.ksefStatusInput.value,
    paymentMethod: dom.paymentMethodInput.value,
    paymentStatus: dom.paymentStatusInput.value,
    currency: dom.currencyInput.value,
    buyer: {
      name: dom.buyerNameInput.value,
      nip: dom.buyerNipInput.value,
      regon: dom.buyerRegonInput.value,
      address: dom.buyerAddressInput.value,
    },
    note: dom.noteInput.value,
    tags: dom.tagsInput.value,
    internalNote: dom.internalNoteInput.value,
    sellerId: seller ? seller.id : "",
    items: collectItemRows(),
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE.draft, JSON.stringify(draft));
}

function clearDraft() {
  localStorage.removeItem(STORAGE.draft);
}

function restoreDraftIfAvailable() {
  const raw = localStorage.getItem(STORAGE.draft);
  if (!raw) return;

  try {
    const draft = JSON.parse(raw);
    if (!draft || !draft.savedAt) return;

    const ageMs = Date.now() - new Date(draft.savedAt).getTime();
    if (ageMs > 1000 * 60 * 60 * 24 * 14) {
      clearDraft();
      return;
    }

    dom.issueDateInput.value = draft.issueDate || dom.issueDateInput.value;
    dom.serviceEndDateInput.value = draft.serviceEndDate || dom.serviceEndDateInput.value;
    dom.dueByAgreementInput.checked = draft.dueByAgreement !== false;
    dom.dueDateInput.value = draft.dueByAgreement === false ? (draft.dueDate || dom.dueDateInput.value) : "";
    syncDueDateMode();
    dom.invoiceNumberInput.value = draft.invoiceNumber || dom.invoiceNumberInput.value;
    dom.ksefStatusInput.value = draft.ksefStatus || dom.ksefStatusInput.value;
    dom.paymentMethodInput.value = draft.paymentMethod || dom.paymentMethodInput.value;
    dom.paymentStatusInput.value = draft.paymentStatus || dom.paymentStatusInput.value;
    dom.currencyInput.value = draft.currency || dom.currencyInput.value;

    fillBuyerIntoForm(draft.buyer || {});

    dom.noteInput.value = draft.note || "";
    dom.tagsInput.value = draft.tags || "";
    dom.internalNoteInput.value = draft.internalNote || "";

    if (draft.sellerId && sellers.some((seller) => seller.id === draft.sellerId)) {
      setActiveSeller(draft.sellerId);
    }

    dom.invoiceItemsRows.innerHTML = "";
    const items = Array.isArray(draft.items) && draft.items.length > 0 ? draft.items : [];
    items.forEach((item) => addItemRow(item));
    ensureAtLeastOneInvoiceRow();
  } catch {
    clearDraft();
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

function paymentMethodLabel(method) {
  if (method === "GOTOWKA") return "Gotówka";
  if (method === "KARTA") return "Karta";
  if (method === "BLIK") return "BLIK";
  return "Przelew";
}

function paymentTermLabel(invoice) {
  if (!invoice) return "";
  if (invoice.dueByAgreement === true || !invoice.dueDate) {
    return "zgodnie z umową";
  }
  return invoice.dueDate;
}

function paymentStatusLabel(status) {
  if (status === "OPLACONA") return "Opłacona";
  if (status === "CZESCIOWO") return "Częściowo";
  return "Nieopłacona";
}

function paymentStatusClass(status) {
  if (status === "OPLACONA") return "status-paid";
  if (status === "CZESCIOWO") return "status-partial";
  return "status-unpaid";
}

function queueStatusLabel(status) {
  if (status === "PRZETWARZANIE") return "Przetwarzanie";
  if (status === "WYSLANA") return "Wysłana";
  if (status === "UPO") return "UPO";
  if (status === "BLAD") return "Błąd";
  return "Oczekuje";
}

function queueStatusClass(status) {
  if (status === "PRZETWARZANIE") return "status-processing";
  if (status === "WYSLANA") return "status-sent";
  if (status === "UPO") return "status-upo";
  if (status === "BLAD") return "status-error";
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
  const [mm, yyyy] = String(key || "").split(".").map(Number);
  return new Date(yyyy || 2000, (mm || 1) - 1);
}

function monthLabelFromKey(key) {
  const [mm, yyyy] = String(key || "").split(".").map(Number);
  const monthName = MONTHS_PL[Math.max(0, Math.min(11, (mm || 1) - 1))] || "";
  return `${monthName} ${yyyy || ""}`.trim();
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
  if (Number.isNaN(date.getTime())) return "";
  return `${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;
}

function formatMoney(value, currency = "PLN") {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(toNumber(value));
}

function toFixed2(value) {
  return toNumber(value).toFixed(2);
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

function parseTags(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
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

function escapeXml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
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

function csvEscape(value) {
  const text = String(value || "");
  if (/[";\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
}

function sanitizeFilename(value) {
  return String(value || "").trim().replaceAll(/[^a-zA-Z0-9\-_.]/g, "_");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function startOfDay(date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function downloadBlob(filename, content, type) {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function loadArray(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadObject(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : fallback;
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

function saveSettings() {
  localStorage.setItem(STORAGE.settings, JSON.stringify(settings));
}

function saveKsefQueue() {
  saveArray(STORAGE.ksefQueue, ksefQueue);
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
  const swPath = new URL("./sw.js", window.location.href).pathname;
  navigator.serviceWorker.register(swPath).catch(() => {
    // no-op for environments where SW is blocked
  });
}
