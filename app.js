const STORAGE_KEY = "pos-escola-restaurante-v1";
const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });

const seed = () => ({
  operatorSelected: false,
  activeView: "caixa",
  activeCategory: "entradas",
  activeSubcategory: "all",
  selectedTableId: "m1",
  selectedLineId: null,
  managementTab: "produtos",
  cashOpen: false,
  cashOpenedAt: "",
  cashFloat: 30,
  businessDate: todayInput(),
  stateVersion: 5,
  lastReceipt: "",
  modal: null,
  editingProductId: null,
  editingFamilyId: null,
  editingFamilyType: null,
  menuProductId: null,
  reportType: "resumo",
  reportStart: todayInput(),
  reportEnd: todayInput(),
  reportDocType: "all",
  reportDocSearch: "",
  viewingPaymentId: null,
  billingExternalOrderId: null,
  creditPaymentId: null,
  activeChannel: "takeaway",
  staff: [
    { id: "s1", name: "Ana", role: "Gerente", pin: "1111" },
    { id: "s2", name: "Bruno", role: "Mesa", pin: "2222" },
    { id: "s3", name: "Carla", role: "Caixa", pin: "3333" },
    { id: "s4", name: "Diogo", role: "Cozinha", pin: "4444" },
  ],
  activeStaffId: "",
  categories: [
    { id: "entradas", name: "Entradas", color: "#126e61", station: "cozinha" },
    { id: "pratos", name: "Pratos", color: "#164b7a", station: "cozinha" },
    { id: "bebidas", name: "Bebidas", color: "#8a3f20", station: "bar" },
    { id: "sobremesas", name: "Sobremesas", color: "#7a3f80", station: "cozinha" },
    { id: "menus", name: "Menus", color: "#b65f17", station: "cozinha" },
  ],
  subcategories: [
    { id: "sopas", categoryId: "entradas", name: "Sopas", station: "cozinha" },
    { id: "marisco", categoryId: "entradas", name: "Marisco", station: "cozinha" },
    { id: "couvert", categoryId: "entradas", name: "Couvert", station: "cozinha" },
    { id: "peixe", categoryId: "pratos", name: "Peixe", station: "cozinha" },
    { id: "carne", categoryId: "pratos", name: "Carne", station: "cozinha" },
    { id: "prato-dia", categoryId: "pratos", name: "Prato do Dia", station: "cozinha" },
    { id: "tacho", categoryId: "pratos", name: "Tacho Português", station: "cozinha" },
    { id: "vegetariano", categoryId: "pratos", name: "Vegetariano", station: "cozinha" },
    { id: "aguas", categoryId: "bebidas", name: "Águas", station: "bar" },
    { id: "cervejas", categoryId: "bebidas", name: "Cervejas", station: "bar" },
    { id: "vinhos", categoryId: "bebidas", name: "Vinhos", station: "bar" },
    { id: "refrigerantes", categoryId: "bebidas", name: "Refrigerantes", station: "bar" },
    { id: "cafeteria", categoryId: "bebidas", name: "Cafetaria", station: "bar" },
    { id: "doces", categoryId: "sobremesas", name: "Doces", station: "cozinha" },
    { id: "fruta", categoryId: "sobremesas", name: "Fruta", station: "cozinha" },
    { id: "almoco", categoryId: "menus", name: "Menu Almoço", station: "cozinha" },
    { id: "jantar", categoryId: "menus", name: "Menu Jantar", station: "cozinha" },
    { id: "infantil", categoryId: "menus", name: "Menu Infantil", station: "cozinha" },
  ],
  products: [
    productDef("p1", "entradas", "sopas", "Sopa do Dia", 3.2, 13, "cozinha", 1.1, 8, "Cozinha quente", "SOPA01", "sem sal, extra azeite", "gluten"),
    productDef("p2", "entradas", "marisco", "Amêijoas à Bulhão", 12.5, 13, "cozinha", 5.2, 14, "Cozinha quente", "ENT02", "sem coentros, picante", "moluscos"),
    productDef("p3", "entradas", "couvert", "Queijo Seco", 4.6, 23, "cozinha", 1.8, 2, "Cozinha fria", "ENT03", "sem pão, extra tostas", "leite, gluten"),
    productDef("p4", "pratos", "peixe", "Bacalhau à Brás", 14.9, 13, "cozinha", 5.9, 16, "Cozinha quente", "PRA04", "sem salsa, ovo bem passado", "peixe, ovos"),
    productDef("p5", "pratos", "carne", "Bife da Vazia", 18.5, 13, "cozinha", 8.4, 18, "Grelha", "PRA05", "mal passado, médio, bem passado, molho à parte", "leite"),
    productDef("p6", "pratos", "peixe", "Arroz de Polvo", 16.7, 13, "cozinha", 7.1, 20, "Cozinha quente", "PRA06", "sem coentros, malandrinho", "moluscos"),
    productDef("p7", "pratos", "vegetariano", "Risotto de Cogumelos", 13.8, 13, "cozinha", 4.4, 17, "Cozinha quente", "PRA07", "sem queijo, extra cogumelos", "leite"),
    productDef("p16", "pratos", "prato-dia", "Cozido à Portuguesa", 13.5, 13, "cozinha", 6.4, 18, "Cozinha quente", "DIA16", "dose normal, meia dose", ""),
    productDef("p17", "pratos", "prato-dia", "Feijoada à Transmontana", 12.8, 13, "cozinha", 5.8, 18, "Cozinha quente", "DIA17", "com arroz branco, sem enchidos", ""),
    productDef("p18", "pratos", "prato-dia", "Jardineira de Vitela", 12.2, 13, "cozinha", 5.1, 16, "Cozinha quente", "DIA18", "bem apurada, extra legumes", ""),
    productDef("p19", "pratos", "tacho", "Tripas à Moda do Porto", 14.2, 13, "cozinha", 6.2, 20, "Cozinha quente", "TAC19", "com arroz branco", ""),
    productDef("p20", "pratos", "tacho", "Carne de Porco à Alentejana", 15.4, 13, "cozinha", 6.7, 18, "Cozinha quente", "TAC20", "sem pickles, batata extra", "moluscos"),
    productDef("p21", "pratos", "peixe", "Polvo à Lagareiro", 18.9, 13, "cozinha", 8.3, 22, "Cozinha quente", "PEI21", "batata a murro, azeite extra", "moluscos"),
    productDef("p22", "pratos", "carne", "Frango no Churrasco", 10.8, 13, "cozinha", 4.0, 15, "Grelha", "CAR22", "picante, sem picante, molho à parte", ""),
    productDef("p23", "pratos", "vegetariano", "Açorda de Cogumelos", 11.6, 13, "cozinha", 3.8, 14, "Cozinha quente", "VEG23", "ovo escalfado, sem ovo", "gluten, ovos"),
    productDef("p8", "bebidas", "aguas", "Água 0,5L", 1.5, 6, "bar", 0.25, 1, "Bar", "BEB08", "fresca, natural", ""),
    productDef("p9", "bebidas", "cervejas", "Imperial", 2.2, 23, "bar", 0.55, 1, "Bar", "BEB09", "fino, caneca", "gluten"),
    productDef("p10", "bebidas", "vinhos", "Vinho Copo", 4.5, 23, "bar", 1.4, 1, "Bar", "BEB10", "branco, tinto, verde", "sulfitos"),
    productDef("p11", "bebidas", "cafeteria", "Café", 0.9, 13, "bar", 0.18, 1, "Bar", "CAF11", "curto, cheio, descafeinado", ""),
    productDef("p24", "bebidas", "aguas", "Água 1L", 2.4, 6, "bar", 0.42, 1, "Bar", "BEB24", "fresca, natural", ""),
    productDef("p25", "bebidas", "cervejas", "Cerveja Garrafa", 2.6, 23, "bar", 0.72, 1, "Bar", "BEB25", "com copo gelado", "gluten"),
    productDef("p26", "bebidas", "vinhos", "Jarro Vinho da Casa 0,5L", 5.8, 23, "bar", 2.0, 1, "Bar", "VIN26", "branco, tinto, verde", "sulfitos"),
    productDef("p27", "bebidas", "refrigerantes", "Sumol Laranja", 2.2, 23, "bar", 0.62, 1, "Bar", "REF27", "com gelo, sem gelo", ""),
    productDef("p28", "bebidas", "refrigerantes", "Compal Pêssego", 2.1, 23, "bar", 0.58, 1, "Bar", "REF28", "fresco", ""),
    productDef("p12", "sobremesas", "doces", "Mousse Chocolate", 4.2, 13, "cozinha", 1.35, 3, "Cozinha fria", "SOB12", "sem chantilly, extra chocolate", "ovos, leite"),
    productDef("p13", "sobremesas", "doces", "Leite Creme", 3.9, 13, "cozinha", 1.05, 4, "Cozinha fria", "SOB13", "queimado agora, sem canela", "ovos, leite"),
    productDef("p29", "sobremesas", "doces", "Arroz Doce", 3.6, 13, "cozinha", 0.9, 3, "Cozinha fria", "SOB29", "canela, sem canela", "leite"),
    productDef("p30", "sobremesas", "doces", "Pudim Abade", 4.8, 13, "cozinha", 1.4, 3, "Cozinha fria", "SOB30", "dose pequena", "ovos"),
    productDef("p31", "sobremesas", "fruta", "Fruta da Época", 2.8, 6, "cozinha", 0.8, 2, "Cozinha fria", "FRU31", "maçã, laranja, banana", ""),
    productDef("p14", "menus", "almoco", "Menu Almoço Tradicional", 12.5, 13, "cozinha", 5.0, 15, "Cozinha quente", "MEN14", "escolher prato, bebida e sobremesa", "", { isMenu: true }),
    productDef("p15", "menus", "jantar", "Menu Jantar Regional", 17.5, 13, "cozinha", 7.2, 18, "Cozinha quente", "MEN15", "escolher prato, bebida e sobremesa", "", { isMenu: true }),
    productDef("p32", "menus", "infantil", "Menu Infantil", 8.5, 13, "cozinha", 3.5, 12, "Cozinha quente", "MEN32", "prato simples, bebida e sobremesa", "", { isMenu: true }),
  ],
  tables: Array.from({ length: 18 }, (_, i) => ({
    id: `m${i + 1}`,
    name: `Mesa ${i + 1}`,
    zone: i < 10 ? "Sala" : "Esplanada",
    seats: i % 5 === 0 ? 6 : 4,
    status: "free",
  })),
  orders: [],
  externalOrders: [],
  payments: historicalPayments(),
  cashMovements: [],
  cashDocuments: [],
});

function line(productId, qty = 1, note = "", status = "new", extras = {}) {
  return { id: crypto.randomUUID(), productId, qty, note, status, createdAt: new Date().toISOString(), ...extras };
}

function cashDocument(type, amount, note, at = new Date().toISOString(), summary = null) {
  const year = new Date(at).getFullYear();
  const detail = summary || emptyCashSummary(amount);
  return {
    id: crypto.randomUUID(),
    docType: type,
    docNumber: `${type} ${year}/${String(Date.now()).slice(-5)}`,
    series: String(year),
    paidAt: at,
    staffId: "s1",
    customerName: "Operação de caixa",
    customerTaxId: "",
    tableName: "Caixa",
    method: "Caixa",
    subtotal: amount,
    discount: 0,
    total: amount,
    vat: {},
    note,
    items: cashSummaryItems(type, detail),
    summary: detail,
    operational: true,
  };
}

function emptyCashSummary(amount = 0) {
  return {
    openedAt: new Date().toISOString(),
    closedAt: "",
    openingFloat: amount,
    salesTotal: 0,
    movementsTotal: 0,
    expectedCash: amount,
    documentCounts: {},
    paymentTotals: {},
    vatTotals: {},
    movementRows: [],
  };
}

function cashSummaryItems(type, summary) {
  if (type === "AC") {
    return [{ name: "Fundo inicial de caixa", qty: 1, total: summary.openingFloat || summary.expectedCash || 0 }];
  }
  return [
    { name: "Vendas do turno", qty: 1, total: summary.salesTotal || 0 },
    { name: "Movimentos de caixa", qty: 1, total: summary.movementsTotal || 0 },
    { name: "Valor esperado em caixa", qty: 1, total: summary.expectedCash || 0 },
  ];
}

function externalOrder(id, channel, customer, address, phone, status, lines, minutesAgo = 0) {
  const createdAt = new Date(Date.now() - minutesAgo * 60000).toISOString();
  return {
    id,
    channel,
    customer,
    address,
    phone,
    status,
    createdAt,
    promisedAt: new Date(Date.now() + Math.max(10, 35 - minutesAgo) * 60000).toISOString(),
    staffId: "s1",
    lines,
  };
}

function todayInput() {
  return new Date().toISOString().slice(0, 10);
}

function startOfYearInput() {
  return `${new Date().getFullYear()}-01-01`;
}

function historicalPayments() {
  const baseProducts = [
    ["Bacalhau à Brás", 14.9, 13],
    ["Bife da Vazia", 18.5, 13],
    ["Arroz de Polvo", 16.7, 13],
    ["Risotto de Cogumelos", 13.8, 13],
    ["Sopa do Dia", 3.2, 13],
    ["Amêijoas à Bulhão", 12.5, 13],
    ["Água 0,5L", 1.5, 6],
    ["Imperial", 2.2, 23],
    ["Vinho Copo", 4.5, 23],
    ["Café", 0.9, 13],
    ["Mousse Chocolate", 4.2, 13],
    ["Leite Creme", 3.9, 13],
    ["Menu Almoço Peixe", 12, 13],
    ["Menu Almoço Carne", 12, 13],
  ];
  const methods = ["Multibanco", "Numerário", "MB Way", "Transferência"];
  const staffIds = ["s1", "s2", "s3"];
  const start = new Date(new Date().getFullYear(), 0, 2, 12, 15);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  today.setDate(today.getDate() - 1);
  const payments = [];
  let cursor = new Date(start);
  let doc = 1;
  while (cursor <= today) {
    const day = cursor.getDay();
    const docs = day === 0 ? 1 : day === 6 ? 4 : 3;
    for (let i = 0; i < docs; i += 1) {
      const paidAt = new Date(cursor);
      paidAt.setHours(12 + ((i * 3) % 10), 10 + ((doc * 7) % 45));
      const lines = [baseProducts[(doc + i) % baseProducts.length], baseProducts[(doc + i + 5) % baseProducts.length], baseProducts[(doc + i + 9) % baseProducts.length]];
      const items = lines.map(([name, price], index) => ({ name, qty: index === 0 ? 2 : 1, total: price * (index === 0 ? 2 : 1) }));
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const discount = doc % 11 === 0 ? subtotal * 0.05 : 0;
      const total = subtotal - discount;
      const vat = {};
      lines.forEach(([name, price, rate], index) => {
        const qty = index === 0 ? 2 : 1;
        const lineTotal = price * qty * (1 - discount / subtotal);
        vat[rate] = (vat[rate] || 0) + lineTotal - lineTotal / (1 + rate / 100);
      });
      payments.push({
        id: `hist-${doc}`,
        paidAt: paidAt.toISOString(),
        docType: doc % 9 === 0 ? "FT" : doc % 4 === 0 ? "FR" : "FS",
        docNumber: `${doc % 9 === 0 ? "FT" : doc % 4 === 0 ? "FR" : "FS"} ${paidAt.getFullYear()}/${String(doc).padStart(5, "0")}`,
        series: String(paidAt.getFullYear()),
        customerName: doc % 7 === 0 ? "Cliente com NIF" : "Consumidor final",
        customerTaxId: doc % 7 === 0 ? `2${String(10000000 + doc).slice(0, 8)}` : "999999990",
        rectificationReason: "",
        originalDoc: "",
        staffId: staffIds[doc % staffIds.length],
        tableName: `Mesa ${(doc % 18) + 1}`,
        method: methods[doc % methods.length],
        subtotal,
        discount,
        total,
        vat,
        items,
      });
      doc += 1;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return payments;
}

function productDef(id, categoryId, subcategoryId, name, price, vat, station, cost, prepTime, printer, plu, modifiers, allergens, extras = {}) {
  return {
    id,
    categoryId,
    subcategoryId,
    name,
    price,
    vat,
    station,
    cost,
    prepTime,
    printer,
    plu,
    modifiers,
    allergens,
    stock: 25,
    active: true,
    ...extras,
  };
}

const resetFromUrl = new URLSearchParams(location.search).has("reset");
if (resetFromUrl) {
  localStorage.removeItem(STORAGE_KEY);
  history.replaceState(null, "", location.pathname);
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : seed();
  } catch {
    return seed();
  }
}

function normalizeState(next) {
  const fresh = seed();
  const needsNewDayReset = (next.stateVersion || 0) < 5 || next.businessDate !== todayInput();
  next.categories = next.categories || fresh.categories;
  next.subcategories = next.subcategories || fresh.subcategories;
  next.categories = mergeById(next.categories, fresh.categories);
  next.subcategories = mergeById(next.subcategories, fresh.subcategories);
  next.categories = next.categories.map((item) => ({ ...item, station: normalizeStation(item.station) }));
  next.subcategories = next.subcategories.map((item) => ({ ...item, station: normalizeStation(item.station) }));
  next.products = mergeById(next.products || [], fresh.products).map((item) => normalizeProduct(item, fresh));
  next.products = next.products.map((item) => {
    const freshProduct = fresh.products.find((productItem) => productItem.id === item.id);
    if (!freshProduct?.isMenu) return item;
    return {
      ...item,
      name: item.name.startsWith("Menu Almoço Peixe") || item.name.startsWith("Menu Almoço Carne") ? freshProduct.name : item.name,
      subcategoryId: freshProduct.subcategoryId,
      price: freshProduct.price,
      isMenu: true,
    };
  });
  next.operatorSelected = Boolean(next.operatorSelected);
  next.activeStaffId = next.activeStaffId || "";
  next.editingProductId = next.editingProductId || null;
  next.editingFamilyId = next.editingFamilyId || null;
  next.editingFamilyType = next.editingFamilyType || null;
  next.menuProductId = next.menuProductId || null;
  next.reportType = next.reportType || "resumo";
  next.reportStart = next.reportStart || todayInput();
  next.reportEnd = next.reportEnd || todayInput();
  next.reportDocType = next.reportDocType || "all";
  next.reportDocSearch = next.reportDocSearch || "";
  next.viewingPaymentId = next.viewingPaymentId || null;
  next.billingExternalOrderId = next.billingExternalOrderId || null;
  next.creditPaymentId = next.creditPaymentId || null;
  next.businessDate = next.businessDate || todayInput();
  next.activeSubcategory = next.activeSubcategory || "all";
  next.activeChannel = next.activeChannel || "takeaway";
  next.externalOrders = next.externalOrders || fresh.externalOrders;
  next.tables = (next.tables || fresh.tables).map((item) => ({ ...item, zone: item.zone === "Bar" ? "Esplanada" : item.zone }));
  next.payments = (next.payments || fresh.payments).map(normalizePayment);
  next.cashDocuments = (next.cashDocuments || fresh.cashDocuments).map(normalizePayment);
  if (needsNewDayReset) {
    next.activeView = "caixa";
    next.selectedTableId = "m1";
    next.cashOpen = false;
    next.cashOpenedAt = "";
    next.cashFloat = 30;
    next.orders = [];
    next.externalOrders = [];
    next.cashMovements = [];
    next.cashDocuments = [];
    next.lastReceipt = "";
    next.modal = next.operatorSelected ? "openCash" : null;
  }
  next.stateVersion = fresh.stateVersion;
  next.businessDate = todayInput();
  return { ...fresh, ...next };
}

function mergeById(current, defaults) {
  const known = new Set((current || []).map((item) => item.id));
  return [...(current || []), ...defaults.filter((item) => !known.has(item.id))];
}

function normalizePayment(payment) {
  const docType = payment.docType || "FS";
  const year = new Date(payment.paidAt || Date.now()).getFullYear();
  return {
    ...payment,
    docType,
    docNumber: payment.docNumber || `${docType} ${year}/00000`,
    series: payment.series || String(year),
    customerName: payment.customerName || "Consumidor final",
    customerTaxId: payment.customerTaxId || "999999990",
    rectificationReason: payment.rectificationReason || "",
    originalDoc: payment.originalDoc || "",
    creditedBy: payment.creditedBy || "",
    creditedAt: payment.creditedAt || "",
    creditReason: payment.creditReason || "",
    creditOf: payment.creditOf || "",
  };
}

function documentTypes() {
  return [
    { id: "FS", name: "Fatura simplificada" },
    { id: "FT", name: "Fatura" },
    { id: "FR", name: "Fatura-recibo" },
    { id: "RC", name: "Recibo" },
    { id: "NC", name: "Nota de crédito" },
    { id: "ND", name: "Nota de débito" },
    { id: "PF", name: "Pró-forma" },
    { id: "AC", name: "Abertura de caixa" },
    { id: "FC", name: "Fecho de caixa" },
  ];
}

function allDocuments() {
  return [...state.payments, ...(state.cashDocuments || [])];
}

function docTypeName(type) {
  return documentTypes().find((item) => item.id === type)?.name || type;
}

function canCreditDocument(payment) {
  return payment && !payment.operational && payment.docType !== "NC" && !payment.creditedBy && Number(payment.total) > 0;
}

function creditStatus(payment) {
  if (payment.creditedBy) return `Creditado por ${payment.creditedBy}`;
  if (payment.creditOf) return `Anula ${payment.originalDoc || "documento anterior"}`;
  return "";
}

function nextDocNumber(type) {
  const year = new Date().getFullYear();
  const count = (state?.payments || []).filter((payment) => payment.docType === type && payment.series === String(year)).length + 1;
  return `${type} ${year}/${String(count).padStart(5, "0")}`;
}

function normalizeProduct(item, fresh = seed()) {
  const fallback = fresh.products.find((p) => p.id === item.id) || {};
  return {
    ...fallback,
    ...item,
    subcategoryId: item.subcategoryId ?? fallback.subcategoryId ?? "",
    cost: Number(item.cost ?? fallback.cost ?? 0),
    prepTime: Number(item.prepTime ?? fallback.prepTime ?? 10),
    station: normalizeStation(item.station ?? fallback.station),
    printer: item.printer ?? fallback.printer ?? (normalizeStation(item.station ?? fallback.station) === "bar" ? "Bar" : "Cozinha"),
    plu: item.plu ?? fallback.plu ?? item.id.toUpperCase(),
    modifiers: item.modifiers ?? fallback.modifiers ?? "",
    allergens: item.allergens ?? fallback.allergens ?? "",
    stock: Number(item.stock ?? fallback.stock ?? 0),
    active: item.active !== false,
  };
}

function normalizeStation(station) {
  return station === "bar" ? "bar" : "cozinha";
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setState(patch) {
  state = { ...state, ...patch };
  save();
  render();
}

function selectedOrder() {
  return state.orders.find((order) => order.tableId === state.selectedTableId);
}

function product(id) {
  return state.products.find((item) => item.id === id);
}

function lineProduct(item) {
  return product(item.productId);
}

function lineName(item) {
  return item.nameOverride || lineProduct(item)?.name || "Produto";
}

function linePrice(item) {
  return Number(item.priceOverride ?? lineProduct(item)?.price ?? 0);
}

function staff(id) {
  return state.staff.find((item) => item.id === id) || state.staff[0];
}

function table(id) {
  return state.tables.find((item) => item.id === id);
}

function orderTotals(order) {
  if (!order) return { subtotal: 0, discount: 0, total: 0, vat: {} };
  const subtotal = order.lines.reduce((sum, item) => sum + linePrice(item) * item.qty, 0);
  const discount = subtotal * ((order.discount || 0) / 100);
  const total = subtotal - discount;
  const vat = {};
  order.lines.forEach((item) => {
    const p = lineProduct(item);
    const lineTotal = linePrice(item) * item.qty * (1 - (order.discount || 0) / 100);
    vat[p.vat] = (vat[p.vat] || 0) + lineTotal - lineTotal / (1 + p.vat / 100);
  });
  return { subtotal, discount, total, vat };
}

function tableStatus(id) {
  const order = state.orders.find((item) => item.tableId === id);
  if (!order) return "free";
  if (order.lines.some((item) => item.status === "new")) return "pending";
  if (minutesSince(order.openedAt) > 40) return "late";
  if (order.lines.some((item) => item.status === "ready")) return "ready";
  if (order.lines.some((item) => item.status === "preparing")) return "preparing";
  if (order.lines.some((item) => item.status === "sent")) return "sent";
  return "open";
}

function minutesSince(iso) {
  return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
}

function icon(view) {
  return { sala: "▦", pedido: "▣", canais: "⇄", cozinha: "▤", bar: "◧", caixa: "€", gestao: "⚙", relatorios: "◫" }[view];
}

function actionCount(view) {
  if (view !== "canais") return 0;
  return state.externalOrders.filter((order) => ["new", "ready"].includes(order.status)).length;
}

function appTitle() {
  return {
    sala: ["Mapa de Sala", "Gestão visual de mesas, estados e contas abertas"],
    pedido: ["Pedido", "Lançamento rápido por categoria, produto e conta ativa"],
    canais: ["Takeaway e Delivery", "Pedidos externos, balcão e plataforma simulada tipo Uber Eats"],
    cozinha: ["Ecrã Cozinha", "Pedidos de preparação na cozinha com temporizadores"],
    bar: ["Ecrã Bar", "Bebidas e cafetaria num ecrã de preparação separado"],
    caixa: ["Caixa", "Abertura, fecho, movimentos e recibos simulados"],
    gestao: ["Gestão", "Produtos, mesas, equipa, IVA e métodos de pagamento"],
    relatorios: ["Relatórios", "Indicadores úteis para discussão em formação"],
  }[state.activeView];
}

function render() {
  if (!state.operatorSelected) {
    document.querySelector("#app").innerHTML = operatorView();
    bindOperator();
    return;
  }
  const [title, subtitle] = appTitle();
  document.querySelector("#app").innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">POS<br>ESCOLA</div>
        ${["sala", "pedido", "canais", "cozinha", "bar", "caixa", "gestao", "relatorios"].map((view) => `
          <button class="nav-button ${state.activeView === view ? "active" : ""}" data-nav="${view}" title="${label(view)}">
            <span>${icon(view)}</span><strong>${label(view)}</strong>
            ${actionCount(view) ? `<em class="nav-badge">${actionCount(view)}</em>` : ""}
          </button>
        `).join("")}
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="title-block">
            <h1>${title}</h1>
            <p>${subtitle}</p>
          </div>
          <div class="operator-strip">
            <select class="select" data-staff>
              ${state.staff.map((person) => `<option value="${person.id}" ${person.id === state.activeStaffId ? "selected" : ""}>${person.name} · ${person.role}</option>`).join("")}
            </select>
            <button class="action ghost" data-change-operator>Trocar funcionário</button>
            <button class="action ghost" data-reset>Repor demonstração</button>
          </div>
        </header>
        <section class="content">${view()}</section>
      </main>
    </div>
    ${state.modal ? modal() : ""}
  `;
  bind();
}

function operatorView() {
  return `
    <main class="operator-login">
      <section class="operator-panel">
        <div class="brand-mark">POS<br>ESCOLA</div>
        <h1>Escolher funcionário</h1>
        <p>Seleciona o perfil para iniciar a sessão de treino.</p>
        <div class="operator-grid">
          ${state.staff.map((person) => `
            <button class="operator-card" data-select-operator="${person.id}">
              <strong>${person.name}</strong>
              <span>${person.role}</span>
              <small>PIN demo ${person.pin}</small>
            </button>
          `).join("")}
        </div>
      </section>
    </main>
  `;
}

function bindOperator() {
  document.querySelectorAll("[data-select-operator]").forEach((el) => el.addEventListener("click", () => {
    setState({
      activeStaffId: el.dataset.selectOperator,
      operatorSelected: true,
      activeView: state.cashOpen ? "sala" : "caixa",
      modal: state.cashOpen ? null : "openCash",
    });
  }));
}

function label(view) {
  return { sala: "Sala", pedido: "Pedido", canais: "Delivery", cozinha: "Cozinha", bar: "Bar", caixa: "Caixa", gestao: "Gestão", relatorios: "Relatórios" }[view];
}

function view() {
  return {
    sala: salaView(),
    pedido: pedidoView(),
    canais: channelsView(),
    cozinha: preparationView("cozinha"),
    bar: preparationView("bar"),
    caixa: caixaView(),
    gestao: gestaoView(),
    relatorios: relatoriosView(),
  }[state.activeView];
}

function salaView() {
  const order = selectedOrder();
  const selected = table(state.selectedTableId);
  const zones = ["Sala", "Esplanada"].filter((zone) => state.tables.some((item) => item.zone === zone));
  return `
    <div class="work-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>Planta operacional</h2>
          <span class="badge">1. escolhe mesa · 2. abrir pedido</span>
        </div>
        <div class="panel-body">
          <div class="floor-zones">
            ${zones.map((zone) => floorZone(zone)).join("")}
          </div>
          <div class="legend">
            <span><i class="dot" style="background:#dfe9e2"></i>Livre</span>
            <span><i class="dot" style="background:#f4d28e"></i>Aberta</span>
            <span><i class="dot" style="background:#ffd36b"></i>Por enviar</span>
            <span><i class="dot" style="background:#bed9f2"></i>Em produção</span>
            <span><i class="dot" style="background:#bfe5ca"></i>Pronto</span>
            <span><i class="dot" style="background:#f0aaa3"></i>Atrasada</span>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <h2>${table(state.selectedTableId)?.name || "Mesa"}</h2>
          <span class="badge">${order ? statusLabel(tableStatus(state.selectedTableId)) : "Sem conta"}</span>
        </div>
        <div class="panel-body">
          ${order ? tableActions(order) : openTablePrompt(selected)}
        </div>
      </section>
    </div>
  `;
}

function floorZone(zone) {
  const items = state.tables.filter((item) => item.zone === zone);
  const open = items.filter((item) => tableStatus(item.id) !== "free").length;
  return `
    <section class="floor-zone ${zone.toLowerCase()}">
      <div class="floor-zone-header">
        <h3>${zone}</h3>
        <span>${items.length} mesas · ${open} abertas</span>
      </div>
      <div class="floor-grid">
        ${items.map(tableCard).join("")}
      </div>
    </section>
  `;
}

function tableCard(item) {
  const status = tableStatus(item.id);
  const order = state.orders.find((o) => o.tableId === item.id);
  const totals = orderTotals(order);
  return `
    <button class="table-card ${status} ${state.selectedTableId === item.id ? "selected" : ""}" data-table="${item.id}" title="Duplo clique para abrir ou entrar no pedido">
      <div><strong>${item.name}</strong><div class="badge">${item.zone} · ${item.seats} pax</div></div>
      <div class="table-meta">
        <span>${statusLabel(status)}</span>
        <span>${order ? `${staff(order.staffId).name} · ${minutesSince(order.openedAt)} min` : "Livre"}</span>
        <span>${order ? euro.format(totals.total) : "Sem consumo"}</span>
      </div>
    </button>
  `;
}

function openTablePrompt(selected) {
  if (!selected) return `<div class="empty">Seleciona uma mesa livre para começar.</div>`;
  return `
    <div class="totals">
      <div class="total-row"><span>Mesa</span><strong>${selected.name}</strong></div>
      <div class="total-row"><span>Zona</span><strong>${selected.zone}</strong></div>
      <div class="total-row"><span>Lugares</span><strong>${selected.seats}</strong></div>
      <div class="total-row big"><span>Estado</span><strong>Livre</strong></div>
    </div>
    <button class="action primary wide-action" data-open-table>Abrir e fazer pedido</button>
  `;
}

function tableActions(order) {
  const totals = orderTotals(order);
  return `
    <div class="totals">
      <div class="total-row"><span>Empregado</span><strong>${staff(order.staffId).name}</strong></div>
      <div class="total-row"><span>Aberta há</span><strong>${minutesSince(order.openedAt)} min</strong></div>
      <div class="total-row"><span>Linhas</span><strong>${order.lines.length}</strong></div>
      <div class="total-row big"><span>Total</span><strong>${euro.format(totals.total)}</strong></div>
    </div>
    <div class="button-grid" style="margin-top:14px">
      <button class="action primary" data-go-pedido>Adicionar pedido</button>
      <button class="action blue" data-send-order>Enviar cozinha</button>
      <button class="action" data-modal="transfer">Transferir mesa</button>
      <button class="action" data-modal="split">Dividir conta</button>
      <button class="action warn" data-modal="discount">Desconto</button>
      <button class="action primary" data-modal="pay">Pagar</button>
    </div>
  `;
}

function pedidoView() {
  const order = selectedOrder();
  const subfamilies = state.subcategories.filter((sub) => sub.categoryId === state.activeCategory);
  const visibleProducts = state.products.filter((item) => item.active && item.categoryId === state.activeCategory && (state.activeSubcategory === "all" || item.subcategoryId === state.activeSubcategory));
  return `
    <div class="pos-grid">
      <section class="category-list">
        ${state.categories.map((cat) => `
          <button class="category-button ${state.activeCategory === cat.id ? "active" : ""}" style="background:${cat.color}" data-category="${cat.id}">
            ${cat.name}<br><small>${cat.station}</small>
          </button>
        `).join("")}
      </section>
      <section class="panel">
        <div class="panel-header">
          <h2>Produtos</h2>
          <span class="badge">${state.categories.find((cat) => cat.id === state.activeCategory).name}</span>
        </div>
        <div class="panel-body">
          <div class="subfamily-strip">
            <button class="subfamily-button ${state.activeSubcategory === "all" ? "active" : ""}" data-subcategory="all">Todos</button>
            ${subfamilies.map((sub) => `<button class="subfamily-button ${state.activeSubcategory === sub.id ? "active" : ""}" data-subcategory="${sub.id}">${sub.name}</button>`).join("")}
          </div>
          <div class="product-grid">
            ${visibleProducts.map((item) => `
              <button class="product-button" data-product="${item.id}">
                <strong>${item.name}</strong>
                <span>${euro.format(item.price)}</span>
              </button>
            `).join("") || `<div class="empty">Sem produtos nesta subfamília.</div>`}
          </div>
        </div>
      </section>
      ${ticket(order)}
    </div>
  `;
}

function ticket(order) {
  const t = table(state.selectedTableId);
  const totals = orderTotals(order);
  const pending = order?.lines.filter((item) => item.status === "new") || [];
  const consumed = order?.lines.filter((item) => ["sent", "preparing", "ready"].includes(item.status)) || [];
  return `
    <aside class="panel ticket">
      <div class="panel-header">
        <h2>${t ? t.name : "Sem mesa"}</h2>
        <span class="badge">${order ? `${staff(order.staffId).name} · ${pending.length} por enviar` : "Abrir conta"}</span>
      </div>
      <div class="ticket-lines">
        ${order && order.lines.length ? `
          ${pending.length ? `<div class="pending-warning">Há ${pending.length} linha${pending.length === 1 ? "" : "s"} ainda não enviada${pending.length === 1 ? "" : "s"} para produção</div>` : ""}
          <div class="ticket-boards">
            ${ticketBoard("Pedido", pending, "new")}
            ${ticketBoard("Consumido", consumed, "consumed")}
          </div>
        ` : `<div class="empty">Abre a mesa ou toca num produto para começar.</div>`}
      </div>
      <div class="ticket-footer">
        <div class="totals">
          <div class="total-row"><span>Subtotal</span><strong>${euro.format(totals.subtotal)}</strong></div>
          <div class="total-row"><span>Desconto</span><strong>${euro.format(totals.discount)}</strong></div>
          <div class="total-row big"><span>Total</span><strong>${euro.format(totals.total)}</strong></div>
        </div>
        <div class="button-grid">
          <button class="action" data-modal="note">Nota</button>
          <button class="action danger" data-void-line>Anular</button>
          <button class="action blue" data-send-order>Enviar ${pending.length ? `(${pending.length})` : ""}</button>
          <button class="action primary" data-modal="pay">Pagar</button>
        </div>
      </div>
    </aside>
  `;
}

function channelsView() {
  const orders = state.externalOrders.filter((order) => state.activeChannel === "all" || order.channel === state.activeChannel);
  return `
    <div class="tabs">
      ${[
        ["takeaway", "Takeaway"],
        ["delivery", "Delivery"],
        ["uber", "Uber Eats simulado"],
        ["all", "Todos"],
      ].map(([id, name]) => `<button class="tab ${state.activeChannel === id ? "active" : ""}" data-channel="${id}">${name}</button>`).join("")}
      <button class="action primary" data-modal="external">Novo pedido</button>
      <button class="action" data-import-uber>Importar Uber Eats</button>
    </div>
    <div class="kds-grid">
      ${orders.length ? orders.map((order) => externalOrderCard(order)).join("") : `<div class="empty">Sem pedidos neste canal.</div>`}
    </div>
  `;
}

function externalOrderCard(order) {
  const totals = externalTotals(order);
  const needsAction = ["new", "ready"].includes(order.status);
  return `
    <article class="kds-card ${minutesSince(order.createdAt) > 18 ? "late" : ""} ${needsAction ? "needs-action" : ""}">
      <div class="kds-head">
        <div><strong>${channelLabel(order.channel)} #${order.id.slice(-4).toUpperCase()}</strong><br><span>${order.customer} · ${time(order.promisedAt)}</span></div>
        <span class="badge">${externalStatus(order.status)}</span>
      </div>
      <div class="kds-items">
        ${needsAction ? `<div class="action-alert">${order.status === "new" ? "Pedido novo por enviar para produção" : "Pedido pronto para faturar/entregar"}</div>` : ""}
        ${order.address ? `<div class="muted">${order.address}</div>` : `<div class="muted">Recolha ao balcão</div>`}
        ${order.lines.map((item) => `<div class="kds-item"><strong>${item.qty} × ${lineName(item)}</strong><br><span>${item.note || "Sem notas"} · ${statusLine(item.status)}</span></div>`).join("")}
        <div class="total-row"><span>Total</span><strong>${euro.format(totals.total)}</strong></div>
        ${externalOrderActions(order)}
      </div>
    </article>
  `;
}

function externalOrderActions(order) {
  if (order.status === "new" || order.status === "accepted") {
    return `<div class="button-grid"><button class="action blue" data-external-send="${order.id}">Enviar produção</button><button class="action danger" data-external-cancel="${order.id}">Cancelar</button></div>`;
  }
  if (order.status === "sent") {
    return `<div class="button-grid"><button class="action danger" data-external-cancel="${order.id}">Cancelar</button></div>`;
  }
  if (order.status === "ready") {
    return `<div class="button-grid"><button class="action primary" data-external-bill="${order.id}">Faturar/entregar</button><button class="action danger" data-external-cancel="${order.id}">Cancelar</button></div>`;
  }
  return `<div class="button-grid"><button class="action" data-external-bill="${order.id}">Ver/faturar novamente</button></div>`;
}

function externalTotals(order) {
  const subtotal = order.lines.reduce((sum, item) => sum + linePrice(item) * item.qty, 0);
  const deliveryFee = order.channel === "delivery" || order.channel === "uber" ? 2.5 : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}

function ticketBoard(title, lines, status) {
  return `
    <div class="ticket-board ${status}">
      <div class="ticket-board-title">
        <strong>${title}</strong>
        <span>${euro.format(lines.reduce((sum, item) => sum + linePrice(item) * item.qty, 0))}</span>
      </div>
      <div class="ticket-board-head"><span>Qnt</span><span>Descrição</span><span>Total</span></div>
      <div class="ticket-board-lines">
        ${lines.length ? lines.map((item) => ticketLine(item)).join("") : `<div class="ticket-board-empty">Sem linhas</div>`}
      </div>
    </div>
  `;
}

function ticketLine(item) {
  const p = lineProduct(item);
  return `
    <div class="line-item ${item.status} ${state.selectedLineId === item.id ? "selected" : ""}" data-line="${item.id}">
      <button class="line-main" data-line-select="${item.id}">
        <strong class="line-qty">${item.qty}</strong>
        <div>
          <div class="line-name">${lineName(item)}</div>
          <div class="line-note">${item.note || statusLine(item.status)} · ${p.station} · IVA ${p.vat}%</div>
        </div>
        <div class="line-price">
          <strong>${euro.format(linePrice(item) * item.qty)}</strong>
        </div>
      </button>
      <div class="line-controls">
        <button class="mini" data-qty="${item.id}" data-delta="-1">−</button>
        <button class="mini" data-qty="${item.id}" data-delta="1">+</button>
      </div>
    </div>
  `;
}

function preparationView(targetStation) {
  const cards = [];
  state.orders.forEach((order) => {
    const lines = order.lines.filter((item) => lineProduct(item).station === targetStation && item.status !== "ready" && item.status !== "paid");
    if (lines.length) cards.push({ id: order.id, source: table(order.tableId).name, detail: staff(order.staffId).name, station: targetStation, lines, kind: "table", openedAt: order.openedAt });
  });
  state.externalOrders.forEach((order) => {
    const lines = order.lines.filter((item) => lineProduct(item).station === targetStation && item.status !== "ready" && item.status !== "paid" && order.status !== "completed");
    if (lines.length) cards.push({ id: order.id, source: channelLabel(order.channel), detail: order.customer, station: targetStation, lines, kind: "external", openedAt: order.createdAt });
  });
  return `
    <div class="tabs">
      <span class="badge">Ecrã dedicado: ${targetStation}</span>
      <span class="badge">Aceitar antes de produzir</span>
      <span class="badge">Atraso a partir de 18 minutos</span>
    </div>
    <div class="kds-grid">
      ${cards.length ? cards.map(({ id, source, detail, station, lines, kind, openedAt }) => {
        const late = Math.max(...lines.map((item) => minutesSince(item.createdAt))) > 18;
        const incoming = lines.some((item) => item.status === "sent");
        return `
          <article class="kds-card ${late ? "late" : ""} ${incoming ? "incoming" : ""}">
            <div class="kds-head">
              <div><strong>${source}</strong><br><span>${station.toUpperCase()} · ${detail}</span></div>
              <span class="badge">${incoming ? "Por aceitar" : `${minutesSince(openedAt)} min`}</span>
            </div>
            <div class="kds-items">
              ${incoming ? `<div class="action-alert">Pedido recebido. Aceitar para entrar em produção.</div>` : ""}
              ${lines.map((item) => `<div class="kds-item"><strong>${item.qty} × ${lineName(item)}</strong><br><span>${item.note || "Sem notas"} · ${statusLine(item.status)}</span></div>`).join("")}
              ${incoming
                ? `<button class="action blue" data-accept-production="${id}" data-kind="${kind}" data-station="${station}">Aceitar</button>`
                : `<button class="action primary" data-bump="${id}" data-kind="${kind}" data-station="${station}">Pronto</button>`}
            </div>
          </article>
        `;
      }).join("") : `<div class="empty">Não há pedidos ativos para ${targetStation}.</div>`}
    </div>
  `;
}

function caixaView() {
  const todayDocs = todayPayments();
  const salesDocs = todayDocs.filter((item) => !item.operational);
  const sales = salesDocs.reduce((sum, item) => sum + item.total, 0);
  const openOrders = openTableOrders();
  const blocked = openOrders.length > 0;
  return `
    <div class="metric-grid">
      <div class="metric"><span>Estado</span><strong>${state.cashOpen ? "Aberta" : "Fechada"}</strong></div>
      <div class="metric"><span>Fundo caixa</span><strong>${euro.format(state.cashFloat)}</strong></div>
      <div class="metric"><span>Vendas</span><strong>${euro.format(sales)}</strong></div>
      <div class="metric"><span>Documentos venda</span><strong>${salesDocs.length}</strong></div>
    </div>
    <div class="work-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>Movimentos</h2>
          <div><button class="action" data-modal="cash">Movimento</button> <button class="action warn" data-close-cash ${blocked ? "disabled" : ""}>${state.cashOpen ? "Fecho" : "Abertura"}</button></div>
        </div>
        <div class="panel-body">
          ${blocked ? `<div class="pending-warning">Não é possível ${state.cashOpen ? "fechar" : "abrir"} a caixa com ${openOrders.length} mesa${openOrders.length === 1 ? "" : "s"} aberta${openOrders.length === 1 ? "" : "s"}: ${openOrders.map((order) => table(order.tableId).name).join(", ")}.</div>` : ""}
          <table class="data-table">
            <thead><tr><th>Hora</th><th>Tipo</th><th>Valor</th><th>Nota</th></tr></thead>
            <tbody>${state.cashMovements.map((item) => `<tr><td>${time(item.at)}</td><td>${item.type}</td><td>${euro.format(item.amount)}</td><td>${item.note}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>Último recibo simulado</h2></div>
        <div class="panel-body">${state.lastReceipt ? `<div class="receipt">${state.lastReceipt}</div>` : `<div class="empty">Ainda não foi emitido recibo nesta sessão.</div>`}</div>
      </section>
    </div>
    <section class="panel" style="margin-top:16px">
      <div class="panel-header">
        <h2>Documentos emitidos hoje</h2>
        <span class="badge">${todayDocs.length} documento${todayDocs.length === 1 ? "" : "s"}</span>
      </div>
      <div class="panel-body">${cashDocumentsTable(todayDocs)}</div>
    </section>
  `;
}

function todayPayments() {
  const start = new Date(`${todayInput()}T00:00:00`);
  const end = new Date(`${todayInput()}T23:59:59`);
  return allDocuments().filter((payment) => {
    const paidAt = new Date(payment.paidAt);
    return paidAt >= start && paidAt <= end;
  });
}

function openTableOrders() {
  return state.orders.filter((order) => order.status !== "paid" && order.status !== "cancelled");
}

function cashDocumentsTable(docs) {
  if (!docs.length) return `<div class="empty">Ainda não foram emitidos documentos hoje.</div>`;
  return `
    <table class="data-table">
      <thead><tr><th>Hora</th><th>Documento</th><th>Cliente</th><th>Método</th><th>Total</th><th></th></tr></thead>
      <tbody>${docs.slice().reverse().map((payment) => `
        <tr>
          <td>${time(payment.paidAt)}</td>
          <td><strong>${payment.docNumber}</strong><br><span class="muted">${docTypeName(payment.docType)}</span>${creditStatus(payment) ? `<br><span class="badge">${creditStatus(payment)}</span>` : ""}</td>
          <td>${payment.customerName || "Consumidor final"}<br><span class="muted">${payment.customerTaxId || "999999990"}</span></td>
          <td>${payment.method}</td>
          <td>${euro.format(payment.total)}</td>
          <td><button class="action" data-view-doc="${payment.id}">Ver</button></td>
        </tr>
      `).join("")}</tbody>
    </table>
  `;
}

function documentsAccessTable(docs) {
  if (!docs.length) return `<div class="empty">Sem documentos para os filtros selecionados.</div>`;
  return `
    <table class="data-table">
      <thead><tr><th>Data</th><th>Documento</th><th>Cliente</th><th>Origem</th><th>Total</th><th></th></tr></thead>
      <tbody>${docs.slice().reverse().map((doc) => `
        <tr>
          <td>${date(doc.paidAt)}</td>
          <td><strong>${doc.docNumber}</strong><br><span class="muted">${docTypeName(doc.docType)}</span>${creditStatus(doc) ? `<br><span class="badge">${creditStatus(doc)}</span>` : ""}</td>
          <td>${doc.customerName || "Consumidor final"}<br><span class="muted">${doc.customerTaxId || ""}</span></td>
          <td>${doc.tableName || "POS"}</td>
          <td>${euro.format(doc.total)}</td>
          <td><button class="action" data-view-doc="${doc.id}">Ver</button></td>
        </tr>
      `).join("")}</tbody>
    </table>
  `;
}

function gestaoView() {
  return `
    <div class="tabs">
      ${["produtos", "familias", "mesas", "equipa", "config"].map((tab) => `<button class="tab ${state.managementTab === tab ? "active" : ""}" data-mgmt="${tab}">${tabLabel(tab)}</button>`).join("")}
    </div>
    <section class="panel">
      <div class="panel-header">
        <h2>${tabLabel(state.managementTab)}</h2>
        <button class="action primary" data-modal="manage">Adicionar</button>
      </div>
      <div class="panel-body">${managementTable()}</div>
    </section>
  `;
}

function relatoriosView() {
  const totals = report();
  const rows = reportRows(state.reportType);
  const documents = filteredDocuments();
  return `
    <div class="report-toolbar">
      <select class="select" data-report-type>
        ${reportTypes().map((item) => `<option value="${item.id}" ${state.reportType === item.id ? "selected" : ""}>${item.name}</option>`).join("")}
      </select>
      <input class="input" type="date" data-report-start value="${state.reportStart}" />
      <input class="input" type="date" data-report-end value="${state.reportEnd}" />
      <select class="select" data-report-doc-type>
        <option value="all" ${state.reportDocType === "all" ? "selected" : ""}>Todos os documentos</option>
        ${documentTypes().map((item) => `<option value="${item.id}" ${state.reportDocType === item.id ? "selected" : ""}>${item.id} · ${item.name}</option>`).join("")}
      </select>
      <input class="input" data-report-doc-search placeholder="Documento, cliente ou NIF" value="${attr(state.reportDocSearch)}" />
      <button class="action" data-export-report="csv">CSV</button>
      <button class="action" data-export-report="xls">Excel</button>
      <button class="action primary" data-export-report="pdf">PDF</button>
    </div>
    <div class="metric-grid">
      <div class="metric"><span>Total vendido</span><strong>${euro.format(totals.sales)}</strong></div>
      <div class="metric"><span>Documentos</span><strong>${filteredPayments().length}</strong></div>
      <div class="metric"><span>Ticket médio</span><strong>${euro.format(totals.avg)}</strong></div>
      <div class="metric"><span>Mesas abertas</span><strong>${state.orders.length}</strong></div>
    </div>
    <div class="work-grid">
      <section class="panel">
        <div class="panel-header"><h2>Vendas por método</h2></div>
        <div class="panel-body">${reportTable(totals.byMethod)}</div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>Produtos mais vendidos</h2></div>
        <div class="panel-body">${reportTable(totals.byProduct)}</div>
      </section>
    </div>
    <section class="panel" style="margin-top:16px">
      <div class="panel-header"><h2>${reportName(state.reportType)}</h2></div>
      <div class="panel-body">${reportDataTable(rows)}</div>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-header">
        <h2>Documentos emitidos</h2>
        <span class="badge">${documents.length} documento${documents.length === 1 ? "" : "s"}</span>
      </div>
      <div class="panel-body">${documentsAccessTable(documents)}</div>
    </section>
  `;
}

function managementTable() {
  if (state.managementTab === "produtos") {
    return `<table class="data-table"><thead><tr><th>Produto</th><th>Preço</th><th>Definições</th><th>Operação</th><th></th></tr></thead><tbody>${state.products.map((item) => `
      <tr>
        <td><strong>${item.name}</strong><br><span class="muted">${productCategory(item).name} / ${productSubcategory(item)?.name || "Sem subfamília"} · PLU ${item.plu}</span></td>
        <td>${euro.format(item.price)}<br><span class="muted">Custo ${euro.format(item.cost || 0)}</span></td>
        <td>IVA ${item.vat}% · ${item.active ? "Ativo" : "Inativo"}<br><span class="muted">${item.modifiers || "Sem modificadores"}</span></td>
        <td>${item.station} · ${item.printer}<br><span class="muted">${item.prepTime} min · stock ${item.stock}</span></td>
        <td><button class="action" data-edit-product="${item.id}">Editar</button></td>
      </tr>
    `).join("")}</tbody></table>`;
  }
  if (state.managementTab === "familias") {
    return `<table class="data-table"><thead><tr><th>Família</th><th>Subfamílias</th><th>Estação</th><th></th></tr></thead><tbody>${state.categories.map((cat) => {
      const subs = state.subcategories.filter((sub) => sub.categoryId === cat.id);
      return `
        <tr>
          <td><strong><span class="family-swatch" style="background:${cat.color}"></span>${cat.name}</strong><br><span class="muted">${productsInCategory(cat.id)} produtos</span></td>
          <td>${subs.map((sub) => `<span class="subchip">${sub.name}<button data-edit-family="subcategory:${sub.id}">Editar</button></span>`).join("") || "<span class=\"muted\">Sem subfamílias</span>"}</td>
          <td>${cat.station}</td>
          <td><button class="action" data-edit-family="category:${cat.id}">Editar família</button></td>
        </tr>
      `;
    }).join("")}</tbody></table>`;
  }
  if (state.managementTab === "mesas") {
    return `<table class="data-table"><thead><tr><th>Mesa</th><th>Zona</th><th>Lugares</th><th>Estado</th></tr></thead><tbody>${state.tables.map((item) => `<tr><td>${item.name}</td><td>${item.zone}</td><td>${item.seats}</td><td>${statusLabel(tableStatus(item.id))}</td></tr>`).join("")}</tbody></table>`;
  }
  if (state.managementTab === "equipa") {
    return `<table class="data-table"><thead><tr><th>Nome</th><th>Perfil</th><th>PIN demo</th><th>Permissões</th></tr></thead><tbody>${state.staff.map((item) => `<tr><td>${item.name}</td><td>${item.role}</td><td>${item.pin}</td><td>${permissions(item.role)}</td></tr>`).join("")}</tbody></table>`;
  }
  return `<table class="data-table"><thead><tr><th>Configuração</th><th>Valor</th></tr></thead><tbody><tr><td>IVA</td><td>6%, 13%, 23%</td></tr><tr><td>Métodos pagamento</td><td>Numerário, Multibanco, MB Way, Transferência</td></tr><tr><td>Persistência</td><td>Browser local com reset</td></tr><tr><td>Fiscalidade</td><td>Simulada, sem AT/SAF-T</td></tr></tbody></table>`;
}

function productCategory(item) {
  return state.categories.find((cat) => cat.id === item.categoryId) || state.categories[0];
}

function productSubcategory(item) {
  return state.subcategories.find((sub) => sub.id === item.subcategoryId);
}

function productsInCategory(categoryId) {
  return state.products.filter((item) => item.categoryId === categoryId).length;
}

function report() {
  const payments = filteredPayments();
  const sales = payments.reduce((sum, item) => sum + item.total, 0);
  const byMethod = group(payments, (item) => item.method, (item) => item.total);
  const productRows = {};
  payments.forEach((payment) => payment.items.forEach((item) => {
    productRows[item.name] = (productRows[item.name] || 0) + item.total;
  }));
  const vatRows = {};
  payments.forEach((payment) => Object.entries(payment.vat).forEach(([rate, amount]) => {
    vatRows[`IVA ${rate}%`] = (vatRows[`IVA ${rate}%`] || 0) + amount;
  }));
  return {
    sales,
    avg: payments.length ? sales / payments.length : 0,
    byMethod,
    byProduct: productRows,
    byVat: vatRows,
  };
}

function filteredPayments() {
  const start = new Date(`${state.reportStart || startOfYearInput()}T00:00:00`);
  const end = new Date(`${state.reportEnd || todayInput()}T23:59:59`);
  const search = normalizeSearch(state.reportDocSearch);
  return state.payments.filter((payment) => {
    const paidAt = new Date(payment.paidAt);
    const typeOk = state.reportDocType === "all" || (payment.docType || "FS") === state.reportDocType;
    const searchOk = !search || normalizeSearch(`${payment.docNumber} ${payment.customerName} ${payment.customerTaxId} ${payment.tableName}`).includes(search);
    return paidAt >= start && paidAt <= end && typeOk && searchOk;
  });
}

function filteredDocuments() {
  const start = new Date(`${state.reportStart || startOfYearInput()}T00:00:00`);
  const end = new Date(`${state.reportEnd || todayInput()}T23:59:59`);
  const search = normalizeSearch(state.reportDocSearch);
  return allDocuments().filter((doc) => {
    const paidAt = new Date(doc.paidAt);
    const typeOk = state.reportDocType === "all" || (doc.docType || "FS") === state.reportDocType;
    const searchOk = !search || normalizeSearch(`${doc.docNumber} ${doc.customerName} ${doc.customerTaxId} ${doc.tableName}`).includes(search);
    return paidAt >= start && paidAt <= end && typeOk && searchOk;
  });
}

function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function group(items, key, value) {
  return items.reduce((acc, item) => {
    const k = key(item);
    acc[k] = (acc[k] || 0) + value(item);
    return acc;
  }, {});
}

function reportTable(rows) {
  const entries = Object.entries(rows).sort((a, b) => b[1] - a[1]);
  if (!entries.length) return `<div class="empty">Sem dados suficientes.</div>`;
  return `<table class="data-table"><thead><tr><th>Indicador</th><th>Total</th></tr></thead><tbody>${entries.map(([name, value]) => `<tr><td>${name}</td><td>${euro.format(value)}</td></tr>`).join("")}</tbody></table>`;
}

function reportTypes() {
  return [
    { id: "resumo", name: "Resumo de vendas" },
    { id: "produtos", name: "Vendas por produto" },
    { id: "familias", name: "Vendas por família" },
    { id: "subfamilias", name: "Vendas por subfamília" },
    { id: "pagamentos", name: "Vendas por método pagamento" },
    { id: "empregados", name: "Vendas por empregado" },
    { id: "iva", name: "IVA liquidado" },
    { id: "tiposdoc", name: "Documentos por tipo" },
    { id: "documentos", name: "Documentos emitidos" },
  ];
}

function reportName(type) {
  return reportTypes().find((item) => item.id === type)?.name || "Relatório";
}

function reportRows(type) {
  if (type === "resumo") {
    const totals = report();
    return [
      { Indicador: "Total vendido", Valor: totals.sales, Formato: "money" },
      { Indicador: "Documentos emitidos", Valor: filteredPayments().length, Formato: "count" },
      { Indicador: "Ticket médio", Valor: totals.avg, Formato: "money" },
      { Indicador: "Mesas abertas", Valor: state.orders.length, Formato: "count" },
    ];
  }
  if (type === "produtos") return aggregatePaymentItems((item) => item.name);
  if (type === "familias") return aggregatePaymentItems((item) => productCategoryByName(item.name)?.name || "Sem família");
  if (type === "subfamilias") return aggregatePaymentItems((item) => productSubcategory(productByName(item.name) || {})?.name || "Sem subfamília");
  if (type === "pagamentos") return objectRows(group(filteredPayments(), (item) => item.method, (item) => item.total));
  if (type === "empregados") return objectRows(group(filteredPayments(), (item) => staff(item.staffId)?.name || "Sem empregado", (item) => item.total));
  if (type === "iva") {
    const rows = {};
    filteredPayments().forEach((payment) => Object.entries(payment.vat).forEach(([rate, amount]) => {
      rows[`IVA ${rate}%`] = (rows[`IVA ${rate}%`] || 0) + amount;
    }));
    return objectRows(rows);
  }
  if (type === "tiposdoc") return objectRows(group(filteredDocuments(), (item) => `${item.docType || "FS"} · ${docTypeName(item.docType || "FS")}`, (item) => item.total));
  if (type === "documentos") {
    return filteredDocuments().map((payment) => ({
      Data: date(payment.paidAt),
      Tipo: `${payment.docType || "FS"} · ${docTypeName(payment.docType || "FS")}`,
      Documento: payment.docNumber || "",
      Cliente: payment.customerName || "Consumidor final",
      NIF: payment.customerTaxId || "999999990",
      Origem: payment.tableName,
      Empregado: staff(payment.staffId)?.name || "",
      Metodo: payment.method,
      Subtotal: payment.subtotal,
      Desconto: payment.discount,
      Total: payment.total,
      Aceder: `<button class="action" data-view-doc="${payment.id}">Ver</button>`,
    }));
  }
  return [];
}

function aggregatePaymentItems(keyFn) {
  const rows = {};
  filteredPayments().forEach((payment) => payment.items.forEach((item) => {
    const key = keyFn(item);
    if (!rows[key]) rows[key] = { Indicador: key, Quantidade: 0, Total: 0 };
    rows[key].Quantidade += item.qty;
    rows[key].Total += item.total;
  }));
  return Object.values(rows).sort((a, b) => b.Total - a.Total);
}

function objectRows(rows) {
  return Object.entries(rows).sort((a, b) => b[1] - a[1]).map(([Indicador, Total]) => ({ Indicador, Total }));
}

function reportDataTable(rows) {
  if (!rows.length) return `<div class="empty">Sem dados suficientes para emitir este relatório.</div>`;
  const keys = Object.keys(rows[0]);
  return `<table class="data-table"><thead><tr>${keys.map((key) => `<th>${key}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${keys.map((key) => `<td>${formatReportCell(row[key], key)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function formatReportCell(value, key = "") {
  if (typeof value !== "number") return value;
  const label = key.toLowerCase();
  if (["total", "subtotal", "desconto"].includes(label)) return euro.format(value);
  if (label === "valor") return Number.isInteger(value) ? String(value) : euro.format(value);
  return value;
}

function productByName(name) {
  return state.products.find((item) => item.name === name);
}

function productCategoryByName(name) {
  const p = productByName(name);
  return p ? productCategory(p) : null;
}

function modal() {
  const order = selectedOrder();
  const body = {
    pay: payModal(order),
    note: noteModal(order),
    discount: discountModal(order),
    transfer: transferModal(order),
    split: splitModal(order),
    cash: cashModal(),
    manage: manageModal(),
    product: productModal(),
    family: familyModal(),
    menuChoice: menuChoiceModal(),
    external: externalOrderModal(),
    externalPay: externalPayModal(),
    document: documentModal(),
    creditNote: creditNoteModal(),
    openCash: openCashModal(),
  }[state.modal];
  return `<div class="modal-backdrop"><div class="modal">${body}</div></div>`;
}

function payModal(order) {
  if (!order) return modalFrame("Pagamento", `<div class="empty">Abre uma mesa antes de pagar.</div>`, "");
  const totals = orderTotals(order);
  return modalFrame("Pagamento", `
    <div class="metric"><span>Total a pagar</span><strong>${euro.format(totals.total)}</strong></div>
    <div class="form-grid">
      <label class="field-label">Tipo documento<select class="select" data-doc-type>
        ${documentTypes().map((item) => `<option value="${item.id}" ${item.id === "FS" ? "selected" : ""}>${item.id} · ${item.name}</option>`).join("")}
      </select></label>
      <label class="field-label">Pagamento<select class="select" data-pay-method>
        <option>Multibanco</option><option>Numerário</option><option>MB Way</option><option>Transferência</option>
      </select></label>
      <label class="field-label">Cliente<input class="input" data-customer-name placeholder="Cliente" value="Consumidor final" /></label>
      <label class="field-label">NIF<input class="input" data-customer-tax placeholder="NIF" value="999999990" /></label>
      <label class="field-label">Doc. original<input class="input" data-original-doc placeholder="Documento original (NC/ND)" /></label>
      <label class="field-label">Motivo retificação<input class="input" data-rectification-reason placeholder="Motivo retificação" /></label>
    </div>
    <div class="muted">Simulação portuguesa: não é programa certificado, não comunica AT, não gera ATCUD/SAF-T real.</div>
    <div class="button-grid">
      <button class="action" data-split-pay="2">Dividir 2</button>
      <button class="action" data-split-pay="3">Dividir 3</button>
    </div>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-pay>Emitir recibo</button>`);
}

function externalPayModal() {
  const order = state.externalOrders.find((item) => item.id === state.billingExternalOrderId);
  if (!order) return modalFrame("Faturar pedido", `<div class="empty">Pedido externo não encontrado.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  const totals = externalTotals(order);
  return modalFrame("Faturar takeaway/delivery", `
    <div class="metric"><span>Total a faturar</span><strong>${euro.format(totals.total)}</strong></div>
    <div class="form-grid">
      <label class="field-label">Tipo documento<select class="select" data-ext-doc-type>
        ${documentTypes().filter((item) => !["AC", "FC"].includes(item.id)).map((item) => `<option value="${item.id}" ${item.id === "FR" ? "selected" : ""}>${item.id} · ${item.name}</option>`).join("")}
      </select></label>
      <label class="field-label">Pagamento<select class="select" data-ext-pay-method>
        <option>${order.channel === "uber" ? "Uber Eats" : order.channel === "delivery" ? "Delivery" : "Takeaway"}</option>
        <option>Multibanco</option><option>Numerário</option><option>MB Way</option>
      </select></label>
      <label class="field-label">Cliente<input class="input" data-ext-bill-customer value="${attr(order.customer)}" /></label>
      <label class="field-label">NIF<input class="input" data-ext-bill-tax value="999999990" /></label>
      <label class="field-label">Doc. original<input class="input" data-ext-original-doc placeholder="Documento original (NC/ND)" /></label>
      <label class="field-label">Motivo retificação<input class="input" data-ext-rectification-reason placeholder="Motivo retificação" /></label>
    </div>
    <div class="muted">Ao emitir, o pedido fica entregue/fechado e entra nos documentos e relatórios.</div>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-external-pay>Emitir e fechar</button>`);
}

function documentModal() {
  const payment = allDocuments().find((item) => item.id === state.viewingPaymentId);
  if (!payment) return modalFrame("Documento emitido", `<div class="empty">Documento não encontrado nos filtros atuais.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  const creditButton = canCreditDocument(payment) ? `<button class="action danger" data-credit-doc="${payment.id}">Anular / emitir NC</button>` : "";
  return modalFrame("Documento emitido", documentHtml(payment), `<button class="action ghost" data-close-modal>Fechar</button>${creditButton}<button class="action primary" data-print-document="${payment.id}">Imprimir / PDF</button>`);
}

function documentHtml(payment) {
  const operational = payment.operational && payment.summary;
  return `
    <div class="document-view">
      ${creditStatus(payment) ? `<div class="pending-warning">${creditStatus(payment)}${payment.creditReason ? ` · ${escapeHtml(payment.creditReason)}` : ""}</div>` : ""}
      <div class="receipt">${receipt(payment)}</div>
      ${operational ? cashSummaryHtml(payment.summary) : ""}
      <table class="data-table">
        <thead><tr><th>Qnt</th><th>Descrição</th><th>Total</th></tr></thead>
        <tbody>${payment.items.map((item) => `<tr><td>${item.qty}</td><td>${item.name}</td><td>${euro.format(item.total)}</td></tr>`).join("")}</tbody>
      </table>
      <div class="muted">Consulta simulada. Sem certificação AT, ATCUD, QR Code fiscal ou comunicação real.</div>
    </div>
  `;
}

function creditNoteModal() {
  const payment = state.payments.find((item) => item.id === state.creditPaymentId);
  if (!payment) return modalFrame("Nota de crédito", `<div class="empty">Documento original não encontrado.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  if (!canCreditDocument(payment)) return modalFrame("Nota de crédito", `<div class="empty">Este documento já foi anulado/creditado ou não permite nota de crédito.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  return modalFrame("Emitir nota de crédito", `
    <div class="metric"><span>Documento original</span><strong>${payment.docNumber}</strong></div>
    <div class="metric"><span>Valor a anular</span><strong>${euro.format(payment.total)}</strong></div>
    <div class="form-grid">
      <label class="field-label">Motivo da anulação/retificação
        <input class="input" data-credit-reason value="Anulação de documento emitido por engano" />
      </label>
    </div>
    <div class="muted">A Nota de Crédito simulada fica ligada ao documento original e entra nos relatórios com valor negativo.</div>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action danger" data-confirm-credit>Emitir nota de crédito</button>`);
}

function menuChoiceModal() {
  const menu = state.products.find((item) => item.id === state.menuProductId);
  if (!menu) return modalFrame("Escolher menu", `<div class="empty">Menu não encontrado.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  const pratos = menu.subcategoryId === "infantil"
    ? state.products.filter((item) => ["p22", "p5", "p23"].includes(item.id))
    : state.products.filter((item) => item.active && item.categoryId === "pratos");
  const bebidas = state.products.filter((item) => item.active && item.categoryId === "bebidas" && item.subcategoryId !== "cafeteria");
  const sobremesas = state.products.filter((item) => item.active && item.categoryId === "sobremesas");
  return modalFrame("Escolher componentes do menu", `
    <div class="metric"><span>${menu.name}</span><strong>${euro.format(menu.price)}</strong></div>
    <div class="menu-choice-grid">
      ${menuChoiceGroup("Prato do dia / principal", "dish", pratos, pratos[0]?.id)}
      ${menuChoiceGroup("Bebida", "drink", bebidas, bebidas[0]?.id)}
      ${menuChoiceGroup("Sobremesa", "dessert", sobremesas, sobremesas[0]?.id)}
    </div>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-menu>Adicionar menu</button>`);
}

function menuChoiceGroup(title, name, items, selectedId) {
  return `
    <section class="choice-panel">
      <h3>${title}</h3>
      ${items.map((item) => `
        <label class="choice-row">
          <input type="radio" name="${name}" value="${item.id}" ${item.id === selectedId ? "checked" : ""} />
          <span>${item.name}</span>
        </label>
      `).join("")}
    </section>
  `;
}

function cashSummaryHtml(summary) {
  return `
    <div class="metric-grid">
      <div class="metric"><span>Abertura</span><strong>${time(summary.openedAt)}</strong></div>
      <div class="metric"><span>Fundo inicial</span><strong>${euro.format(summary.openingFloat || 0)}</strong></div>
      <div class="metric"><span>Vendas</span><strong>${euro.format(summary.salesTotal || 0)}</strong></div>
      <div class="metric"><span>Previsto</span><strong>${euro.format(summary.expectedCash || 0)}</strong></div>
    </div>
    <div class="work-grid">
      <section>${reportDataTable(objectRows(summary.documentCounts || {}))}</section>
      <section>${reportDataTable(objectRows(summary.paymentTotals || {}))}</section>
    </div>
    <section style="margin-top:12px">${reportDataTable(objectRows(summary.vatTotals || {}))}</section>
    <section style="margin-top:12px">${reportDataTable(summary.movementRows || [])}</section>
  `;
}

function noteModal(order) {
  const current = order?.lines.find((item) => item.id === state.selectedLineId);
  return modalFrame("Nota da linha", `
    ${current ? `<textarea class="textarea" data-note-text placeholder="Ex.: sem sal, bem passado, alergia">${current.note || ""}</textarea>` : `<div class="empty">Seleciona uma linha do pedido para escrever nota.</div>`}
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-note>Guardar</button>`);
}

function discountModal(order) {
  return modalFrame("Desconto", `
    <input class="input" type="number" min="0" max="100" step="1" data-discount-value value="${order?.discount || 0}" />
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-discount>Aplicar</button>`);
}

function transferModal(order) {
  return modalFrame("Transferir mesa", `
    <select class="select" data-transfer-target>
      ${state.tables.filter((item) => item.id !== order?.tableId && !state.orders.some((o) => o.tableId === item.id)).map((item) => `<option value="${item.id}">${item.name} · ${item.zone}</option>`).join("")}
    </select>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-transfer>Transferir</button>`);
}

function splitModal(order) {
  const lines = order?.lines || [];
  return modalFrame("Dividir conta", `
    <p style="margin:0;color:var(--muted)">Seleciona as linhas que devem ir para uma nova mesa livre.</p>
    <select class="select" data-split-target>${state.tables.filter((item) => !state.orders.some((o) => o.tableId === item.id)).map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select>
    ${lines.map((item) => `<label><input type="checkbox" data-split-line value="${item.id}" /> ${item.qty} × ${lineName(item)}</label>`).join("")}
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-split>Dividir</button>`);
}

function cashModal() {
  return modalFrame("Movimento de caixa", `
    <select class="select" data-cash-type><option>Entrada</option><option>Saída</option></select>
    <input class="input" data-cash-amount type="number" min="0" step="0.01" placeholder="Valor" />
    <input class="input" data-cash-note placeholder="Nota" />
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-cash>Guardar</button>`);
}

function openCashModal() {
  return modalFrame("Abertura de caixa", `
    <label class="field-label">Fundo inicial
      <input class="input" data-opening-float type="number" min="0" step="0.01" value="${state.cashFloat || 0}" />
    </label>
    <label class="field-label">Observação
      <input class="input" data-opening-note placeholder="Ex.: conferido por gerente" value="Abertura de caixa" />
    </label>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-confirm-open-cash>Abrir caixa</button>`);
}

function externalOrderModal() {
  return modalFrame("Novo takeaway/delivery", `
    <div class="form-grid">
      <select class="select" data-ext-channel>
        <option value="takeaway">Takeaway</option>
        <option value="delivery">Delivery próprio</option>
        <option value="uber">Uber Eats simulado</option>
      </select>
      <input class="input" data-ext-customer placeholder="Cliente" />
      <input class="input" data-ext-phone placeholder="Telefone" />
      <input class="input" data-ext-address placeholder="Morada / recolha" />
      <select class="select" data-ext-product>${state.products.filter((item) => item.active).map((item) => `<option value="${item.id}">${item.name} · ${euro.format(item.price)}</option>`).join("")}</select>
      <input class="input" data-ext-qty type="number" min="1" value="1" />
      <input class="input full" data-ext-note placeholder="Notas do pedido" />
    </div>
  `, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-external>Criar pedido</button>`);
}

function channelLabel(channel) {
  return { takeaway: "Takeaway", delivery: "Delivery", uber: "Uber Eats" }[channel] || channel;
}

function externalStatus(status) {
  return { new: "Novo", accepted: "Aceite", sent: "Em preparação", ready: "Pronto", completed: "Fechado", cancelled: "Cancelado" }[status] || status;
}

function manageModal() {
  const tab = state.managementTab;
  const forms = {
    produtos: productForm(),
    familias: familyForm(),
    mesas: `
      <input class="input" data-new-name placeholder="Nome da mesa" />
      <input class="input" data-new-zone placeholder="Zona" />
      <input class="input" data-new-seats type="number" placeholder="Lugares" />
    `,
    equipa: `
      <input class="input" data-new-name placeholder="Nome" />
      <select class="select" data-new-role><option>Mesa</option><option>Caixa</option><option>Cozinha</option><option>Gerente</option></select>
    `,
    config: `<div class="empty">Configurações base incluídas na demonstração.</div>`,
  }[tab];
  return modalFrame(`Adicionar ${tabLabel(tab)}`, `<div class="form-grid">${forms}</div>`, `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-manage>Guardar</button>`);
}

function familyModal() {
  const item = state.editingFamilyType === "category"
    ? state.categories.find((cat) => cat.id === state.editingFamilyId)
    : state.subcategories.find((sub) => sub.id === state.editingFamilyId);
  if (!item) return modalFrame("Editar família", `<div class="empty">Família não encontrada.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  return modalFrame(
    state.editingFamilyType === "category" ? `Editar família ${item.name}` : `Editar subfamília ${item.name}`,
    `<div class="form-grid">${familyForm(item, state.editingFamilyType)}</div>`,
    `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-family>Guardar alterações</button>`,
  );
}

function familyForm(item = {}, type = "category") {
  return `
    <select class="select" data-family-type>
      <option value="category" ${type === "category" ? "selected" : ""}>Família</option>
      <option value="subcategory" ${type === "subcategory" ? "selected" : ""}>Subfamília</option>
    </select>
    <input class="input" data-family-name placeholder="Nome" value="${attr(item.name || "")}" />
    <select class="select" data-family-parent>
      ${state.categories.map((cat) => `<option value="${cat.id}" ${cat.id === item.categoryId ? "selected" : ""}>Dentro de: ${cat.name}</option>`).join("")}
    </select>
    <select class="select" data-family-station>${["cozinha", "bar"].map((station) => `<option value="${station}" ${station === normalizeStation(item.station) ? "selected" : ""}>${station}</option>`).join("")}</select>
    <input class="input full" data-family-color type="color" value="${attr(item.color || "#126e61")}" />
  `;
}

function productModal() {
  const item = state.products.find((p) => p.id === state.editingProductId);
  if (!item) return modalFrame("Editar produto", `<div class="empty">Produto não encontrado.</div>`, `<button class="action ghost" data-close-modal>Fechar</button>`);
  return modalFrame(
    `Editar ${item.name}`,
    `<div class="form-grid">${productForm(item)}</div>`,
    `<button class="action ghost" data-close-modal>Cancelar</button><button class="action primary" data-save-product>Guardar alterações</button>`,
  );
}

function productForm(item = {}) {
  return `
    <input class="input" data-product-name placeholder="Nome do produto" value="${attr(item.name || "")}" />
    <input class="input" data-product-plu placeholder="PLU / código" value="${attr(item.plu || "")}" />
    <input class="input" data-product-price type="number" step="0.01" placeholder="Preço venda" value="${item.price ?? ""}" />
    <input class="input" data-product-cost type="number" step="0.01" placeholder="Custo estimado" value="${item.cost ?? ""}" />
    <select class="select" data-product-category>${state.categories.map((cat) => `<option value="${cat.id}" ${cat.id === item.categoryId ? "selected" : ""}>${cat.name}</option>`).join("")}</select>
    <select class="select" data-product-subcategory>${state.subcategories.map((sub) => `<option value="${sub.id}" ${sub.id === item.subcategoryId ? "selected" : ""}>${productCategory({ categoryId: sub.categoryId }).name} / ${sub.name}</option>`).join("")}</select>
    <select class="select" data-product-vat>${[6, 13, 23].map((vat) => `<option value="${vat}" ${Number(item.vat ?? 13) === vat ? "selected" : ""}>IVA ${vat}%</option>`).join("")}</select>
    <select class="select" data-product-station>${["cozinha", "bar"].map((station) => `<option value="${station}" ${station === normalizeStation(item.station) ? "selected" : ""}>${station}</option>`).join("")}</select>
    <input class="input" data-product-printer placeholder="Impressora / monitor" value="${attr(item.printer || "")}" />
    <input class="input" data-product-prep type="number" step="1" placeholder="Tempo preparação min." value="${item.prepTime ?? ""}" />
    <input class="input" data-product-stock type="number" step="1" placeholder="Stock demo" value="${item.stock ?? ""}" />
    <input class="input full" data-product-modifiers placeholder="Modificadores: sem sal, mal passado, extra molho..." value="${attr(item.modifiers || "")}" />
    <input class="input full" data-product-allergens placeholder="Alergénios" value="${attr(item.allergens || "")}" />
    <label class="check-row full"><input type="checkbox" data-product-active ${item.active !== false ? "checked" : ""} /> Produto ativo no POS</label>
  `;
}

function modalFrame(title, body, footer) {
  return `<div class="panel-header"><h2>${title}</h2><button class="mini" data-close-modal>×</button></div><div class="panel-body">${body}</div><div class="panel-header">${footer}</div>`;
}

function bind() {
  document.querySelectorAll("[data-nav]").forEach((el) => el.addEventListener("click", () => setState({ activeView: el.dataset.nav })));
  document.querySelectorAll("[data-channel]").forEach((el) => el.addEventListener("click", () => setState({ activeChannel: el.dataset.channel })));
  document.querySelector("[data-staff]")?.addEventListener("change", (e) => setState({ activeStaffId: e.target.value }));
  document.querySelector("[data-change-operator]")?.addEventListener("click", () => setState({ operatorSelected: false }));
  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    if (confirm("Repor todos os dados de demonstração?")) {
      state = seed();
      save();
      render();
    }
  });
  document.querySelectorAll("[data-table]").forEach((el) => el.addEventListener("click", () => setState({ selectedTableId: el.dataset.table, activeView: "sala" })));
  document.querySelectorAll("[data-table]").forEach((el) => el.addEventListener("dblclick", () => openTable(el.dataset.table)));
  document.querySelector("[data-open-table]")?.addEventListener("click", openTable);
  document.querySelector("[data-go-pedido]")?.addEventListener("click", () => setState({ activeView: "pedido" }));
  document.querySelectorAll("[data-category]").forEach((el) => el.addEventListener("click", () => setState({ activeCategory: el.dataset.category, activeSubcategory: "all" })));
  document.querySelectorAll("[data-subcategory]").forEach((el) => el.addEventListener("click", () => setState({ activeSubcategory: el.dataset.subcategory })));
  document.querySelectorAll("[data-product]").forEach((el) => el.addEventListener("click", () => addProduct(el.dataset.product)));
  document.querySelectorAll("[data-line]").forEach((el) => el.addEventListener("click", (e) => {
    if (e.target.closest("[data-qty]")) return;
    setState({ selectedLineId: el.dataset.line });
  }));
  document.querySelectorAll("[data-qty]").forEach((el) => el.addEventListener("click", (e) => {
    e.stopPropagation();
    changeQty(el.dataset.qty, Number(el.dataset.delta));
  }));
  document.querySelector("[data-void-line]")?.addEventListener("click", voidLine);
  document.querySelectorAll("[data-modal]").forEach((el) => el.addEventListener("click", () => setState({ modal: el.dataset.modal })));
  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", () => setState({ modal: null })));
  document.querySelector("[data-send-order]")?.addEventListener("click", sendOrder);
  document.querySelectorAll("[data-accept-production]").forEach((el) => el.addEventListener("click", () => acceptProduction(el.dataset.acceptProduction, el.dataset.station, el.dataset.kind)));
  document.querySelectorAll("[data-bump]").forEach((el) => el.addEventListener("click", () => bump(el.dataset.bump, el.dataset.station, el.dataset.kind)));
  document.querySelector("[data-import-uber]")?.addEventListener("click", importUberOrder);
  document.querySelectorAll("[data-external-send]").forEach((el) => el.addEventListener("click", () => sendExternalOrder(el.dataset.externalSend)));
  document.querySelectorAll("[data-external-cancel]").forEach((el) => el.addEventListener("click", () => cancelExternalOrder(el.dataset.externalCancel)));
  document.querySelectorAll("[data-external-bill]").forEach((el) => el.addEventListener("click", () => setState({ modal: "externalPay", billingExternalOrderId: el.dataset.externalBill })));
  document.querySelectorAll("[data-mgmt]").forEach((el) => el.addEventListener("click", () => setState({ managementTab: el.dataset.mgmt })));
  document.querySelectorAll("[data-edit-product]").forEach((el) => el.addEventListener("click", () => setState({ modal: "product", editingProductId: el.dataset.editProduct })));
  document.querySelectorAll("[data-edit-family]").forEach((el) => el.addEventListener("click", () => {
    const [type, id] = el.dataset.editFamily.split(":");
    setState({ modal: "family", editingFamilyType: type, editingFamilyId: id });
  }));
  document.querySelector("[data-report-type]")?.addEventListener("change", (e) => setState({ reportType: e.target.value }));
  document.querySelector("[data-report-start]")?.addEventListener("change", (e) => setState({ reportStart: e.target.value }));
  document.querySelector("[data-report-end]")?.addEventListener("change", (e) => setState({ reportEnd: e.target.value }));
  document.querySelector("[data-report-doc-type]")?.addEventListener("change", (e) => setState({ reportDocType: e.target.value }));
  document.querySelector("[data-report-doc-search]")?.addEventListener("input", (e) => setState({ reportDocSearch: e.target.value }));
  document.querySelectorAll("[data-export-report]").forEach((el) => el.addEventListener("click", () => exportReport(el.dataset.exportReport)));
  document.querySelectorAll("[data-view-doc]").forEach((el) => el.addEventListener("click", () => setState({ modal: "document", viewingPaymentId: el.dataset.viewDoc })));
  document.querySelectorAll("[data-print-document]").forEach((el) => el.addEventListener("click", () => printDocument(el.dataset.printDocument)));
  document.querySelectorAll("[data-credit-doc]").forEach((el) => el.addEventListener("click", () => setState({ modal: "creditNote", creditPaymentId: el.dataset.creditDoc })));
  document.querySelector("[data-confirm-pay]")?.addEventListener("click", confirmPay);
  document.querySelector("[data-confirm-external-pay]")?.addEventListener("click", confirmExternalPay);
  document.querySelector("[data-confirm-credit]")?.addEventListener("click", confirmCreditNote);
  document.querySelector("[data-confirm-menu]")?.addEventListener("click", confirmMenuChoice);
  document.querySelector("[data-save-note]")?.addEventListener("click", saveNote);
  document.querySelector("[data-save-discount]")?.addEventListener("click", saveDiscount);
  document.querySelector("[data-confirm-transfer]")?.addEventListener("click", transferTable);
  document.querySelector("[data-confirm-split]")?.addEventListener("click", splitOrder);
  document.querySelector("[data-save-cash]")?.addEventListener("click", saveCash);
  document.querySelector("[data-save-manage]")?.addEventListener("click", saveManage);
  document.querySelector("[data-save-product]")?.addEventListener("click", saveProduct);
  document.querySelector("[data-save-family]")?.addEventListener("click", saveFamily);
  document.querySelector("[data-save-external]")?.addEventListener("click", saveExternalOrder);
  document.querySelector("[data-close-cash]")?.addEventListener("click", () => state.cashOpen ? closeCash() : openCash());
  document.querySelector("[data-confirm-open-cash]")?.addEventListener("click", openCashWithFloat);
  document.querySelectorAll("[data-split-pay]").forEach((el) => el.addEventListener("click", () => alert(`Valor por pessoa: ${euro.format(orderTotals(selectedOrder()).total / Number(el.dataset.splitPay))}`)));
}

function openTable(tableId = state.selectedTableId) {
  if (!state.cashOpen) return setState({ activeView: "caixa", modal: "openCash" });
  state.selectedTableId = tableId;
  if (selectedOrder()) return setState({ activeView: "pedido" });
  state.orders.push({ id: crypto.randomUUID(), tableId: state.selectedTableId, staffId: state.activeStaffId, openedAt: new Date().toISOString(), discount: 0, status: "open", lines: [] });
  setState({ activeView: "pedido" });
}

function addProduct(productId) {
  if (!state.cashOpen) return setState({ activeView: "caixa", modal: "openCash" });
  const selectedProduct = product(productId);
  if (selectedProduct?.isMenu) return setState({ modal: "menuChoice", menuProductId: productId });
  let order = selectedOrder();
  if (!order) {
    state.orders.push({ id: crypto.randomUUID(), tableId: state.selectedTableId, staffId: state.activeStaffId, openedAt: new Date().toISOString(), discount: 0, status: "open", lines: [] });
    order = selectedOrder();
  }
  const existing = order.lines.find((item) => item.productId === productId && item.status === "new" && !item.note);
  if (existing) existing.qty += 1;
  else order.lines.push(line(productId));
  state.selectedLineId = existing?.id || order.lines.at(-1).id;
  save();
  render();
}

function confirmMenuChoice() {
  if (!state.cashOpen) return setState({ activeView: "caixa", modal: "openCash" });
  const menu = product(state.menuProductId);
  if (!menu) return;
  let order = selectedOrder();
  if (!order) {
    state.orders.push({ id: crypto.randomUUID(), tableId: state.selectedTableId, staffId: state.activeStaffId, openedAt: new Date().toISOString(), discount: 0, status: "open", lines: [] });
    order = selectedOrder();
  }
  const dish = product(document.querySelector('input[name="dish"]:checked')?.value);
  const drink = product(document.querySelector('input[name="drink"]:checked')?.value);
  const dessert = product(document.querySelector('input[name="dessert"]:checked')?.value);
  if (!dish || !drink || !dessert) return;
  const bundleId = crypto.randomUUID();
  order.lines.push(line(menu.id, 1, `Prato: ${dish.name} · Bebida: ${drink.name} · Sobremesa: ${dessert.name}`, "new", { bundleId }));
  order.lines.push(line(dish.id, 1, `Incluído em ${menu.name}`, "new", { bundleId, priceOverride: 0, nameOverride: `Incluído: ${dish.name}` }));
  order.lines.push(line(drink.id, 1, `Incluído em ${menu.name}`, "new", { bundleId, priceOverride: 0, nameOverride: `Incluído: ${drink.name}` }));
  order.lines.push(line(dessert.id, 1, `Incluído em ${menu.name}`, "new", { bundleId, priceOverride: 0, nameOverride: `Incluído: ${dessert.name}` }));
  state.modal = null;
  state.menuProductId = null;
  save();
  render();
}

function changeQty(lineId, delta) {
  const order = selectedOrder();
  const item = order?.lines.find((lineItem) => lineItem.id === lineId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) order.lines = order.lines.filter((lineItem) => lineItem.id !== lineId);
  save();
  render();
}

function voidLine() {
  const order = selectedOrder();
  if (!order || !state.selectedLineId) return;
  order.lines = order.lines.filter((item) => item.id !== state.selectedLineId);
  state.selectedLineId = null;
  save();
  render();
}

function sendOrder() {
  const order = selectedOrder();
  if (!order) return;
  order.lines.forEach((item) => {
    if (item.status === "new") item.status = "sent";
  });
  order.status = "sent";
  save();
  render();
}

function acceptProduction(orderId, station, kind = "table") {
  const order = kind === "external" ? state.externalOrders.find((item) => item.id === orderId) : state.orders.find((item) => item.id === orderId);
  if (!order) return;
  order.lines.forEach((item) => {
    if (lineProduct(item).station === station && item.status === "sent") item.status = "preparing";
  });
  save();
  render();
}

function bump(orderId, station, kind = "table") {
  const order = kind === "external" ? state.externalOrders.find((item) => item.id === orderId) : state.orders.find((item) => item.id === orderId);
  if (!order) return;
  order.lines.forEach((item) => {
    if (lineProduct(item).station === station && item.status === "preparing") item.status = "ready";
  });
  if (kind === "external" && order.lines.every((item) => item.status === "ready")) order.status = "ready";
  save();
  render();
}

function sendExternalOrder(orderId) {
  const order = state.externalOrders.find((item) => item.id === orderId);
  if (!order) return;
  order.lines.forEach((item) => {
    if (item.status === "new") item.status = "sent";
  });
  order.status = "sent";
  save();
  render();
}

function cancelExternalOrder(orderId) {
  const order = state.externalOrders.find((item) => item.id === orderId);
  if (!order) return;
  order.status = "cancelled";
  order.lines.forEach((item) => item.status = "cancelled");
  save();
  render();
}

function confirmExternalPay() {
  const order = state.externalOrders.find((item) => item.id === state.billingExternalOrderId);
  if (!order) return;
  order.lines.forEach((item) => item.status = "paid");
  order.status = "completed";
  const totals = externalTotals(order);
  const docType = document.querySelector("[data-ext-doc-type]").value;
  const sign = docType === "NC" ? -1 : 1;
  state.payments.push({
    id: crypto.randomUUID(),
    paidAt: new Date().toISOString(),
    docType,
    docNumber: nextDocNumber(docType),
    series: String(new Date().getFullYear()),
    customerName: document.querySelector("[data-ext-bill-customer]").value.trim() || order.customer,
    customerTaxId: document.querySelector("[data-ext-bill-tax]").value.trim() || "999999990",
    rectificationReason: document.querySelector("[data-ext-rectification-reason]").value.trim(),
    originalDoc: document.querySelector("[data-ext-original-doc]").value.trim(),
    staffId: state.activeStaffId,
    tableName: channelLabel(order.channel),
    method: document.querySelector("[data-ext-pay-method]").value,
    subtotal: totals.subtotal * sign,
    discount: 0,
    total: totals.total * sign,
    vat: signedVat(vatForLines(order.lines), sign),
    items: [
      ...order.lines.map((item) => ({ name: lineName(item), qty: item.qty, total: linePrice(item) * item.qty * sign })),
      ...(totals.deliveryFee ? [{ name: "Taxa de entrega", qty: 1, total: totals.deliveryFee * sign }] : []),
    ],
  });
  state.modal = null;
  state.billingExternalOrderId = null;
  save();
  render();
}

function saveExternalOrder() {
  const productId = document.querySelector("[data-ext-product]").value;
  const qty = Math.max(1, Number(document.querySelector("[data-ext-qty]").value || 1));
  const channel = document.querySelector("[data-ext-channel]").value;
  state.externalOrders.unshift(externalOrder(
    crypto.randomUUID(),
    channel,
    document.querySelector("[data-ext-customer]").value.trim() || "Cliente balcão",
    document.querySelector("[data-ext-address]").value.trim(),
    document.querySelector("[data-ext-phone]").value.trim(),
    "new",
    [line(productId, qty, document.querySelector("[data-ext-note]").value.trim(), "new")],
  ));
  state.modal = null;
  state.activeChannel = channel;
  save();
  render();
}

function importUberOrder() {
  const samples = [
    ["p4", 1, "Sem salsa"],
    ["p14", 2, "Bebida incluída"],
    ["p12", 1, "Sem chantilly"],
  ];
  state.externalOrders.unshift(externalOrder(
    crypto.randomUUID(),
    "uber",
    "Cliente Uber Eats",
    "Pedido importado da plataforma",
    "app",
    "accepted",
    samples.map(([productId, qty, note]) => line(productId, qty, note, "new")),
  ));
  state.activeChannel = "uber";
  save();
  render();
}

function vatForLines(lines) {
  const vat = {};
  lines.forEach((item) => {
    const p = lineProduct(item);
    const total = linePrice(item) * item.qty;
    vat[p.vat] = (vat[p.vat] || 0) + total - total / (1 + p.vat / 100);
  });
  return vat;
}

function confirmPay() {
  const order = selectedOrder();
  if (!order) return;
  const totals = orderTotals(order);
  const docType = document.querySelector("[data-doc-type]").value;
  const sign = docType === "NC" ? -1 : 1;
  const payment = {
    id: crypto.randomUUID(),
    paidAt: new Date().toISOString(),
    docType,
    docNumber: nextDocNumber(docType),
    series: String(new Date().getFullYear()),
    customerName: document.querySelector("[data-customer-name]").value.trim() || "Consumidor final",
    customerTaxId: document.querySelector("[data-customer-tax]").value.trim() || "999999990",
    rectificationReason: document.querySelector("[data-rectification-reason]").value.trim(),
    originalDoc: document.querySelector("[data-original-doc]").value.trim(),
    staffId: state.activeStaffId,
    tableName: table(order.tableId).name,
    method: document.querySelector("[data-pay-method]").value,
    subtotal: totals.subtotal * sign,
    discount: totals.discount * sign,
    total: totals.total * sign,
    vat: signedVat(totals.vat, sign),
    items: order.lines.map((item) => ({ name: lineName(item), qty: item.qty, total: linePrice(item) * item.qty * sign })),
  };
  state.payments.push(payment);
  state.lastReceipt = receipt(payment);
  state.orders = state.orders.filter((item) => item.id !== order.id);
  state.modal = null;
  state.activeView = "caixa";
  state.selectedLineId = null;
  save();
  render();
}

function confirmCreditNote() {
  const original = state.payments.find((item) => item.id === state.creditPaymentId);
  if (!canCreditDocument(original)) return;
  const reason = document.querySelector("[data-credit-reason]")?.value.trim() || "Anulação de documento emitido por engano";
  const docNumber = nextDocNumber("NC");
  const credit = {
    id: crypto.randomUUID(),
    paidAt: new Date().toISOString(),
    docType: "NC",
    docNumber,
    series: String(new Date().getFullYear()),
    customerName: original.customerName,
    customerTaxId: original.customerTaxId,
    rectificationReason: reason,
    originalDoc: original.docNumber,
    creditOf: original.id,
    staffId: state.activeStaffId || original.staffId,
    tableName: original.tableName,
    method: "Nota de crédito",
    subtotal: -Math.abs(Number(original.subtotal || 0)),
    discount: -Math.abs(Number(original.discount || 0)),
    total: -Math.abs(Number(original.total || 0)),
    vat: signedVat(original.vat || {}, -1),
    items: (original.items || []).map((item) => ({
      name: item.name,
      qty: item.qty,
      total: -Math.abs(Number(item.total || 0)),
    })),
  };
  original.creditedBy = docNumber;
  original.creditedAt = credit.paidAt;
  original.creditReason = reason;
  state.payments.push(credit);
  state.lastReceipt = receipt(credit);
  state.modal = "document";
  state.viewingPaymentId = credit.id;
  state.creditPaymentId = null;
  save();
  render();
}

function signedVat(vat, sign) {
  return Object.fromEntries(Object.entries(vat).map(([rate, amount]) => [rate, amount * sign]));
}

function receipt(payment) {
  if (payment.operational) return operationalReceipt(payment);
  return [
    "POS ESCOLA RESTAURANTE",
    "Documento de treino sem valor fiscal",
    `${payment.docNumber || ""} · ${docTypeName(payment.docType || "FS")}`,
    `${date(payment.paidAt)} · ${payment.tableName}`,
    `Cliente: ${payment.customerName || "Consumidor final"} · NIF ${payment.customerTaxId || "999999990"}`,
    `Operador: ${staff(payment.staffId).name}`,
    payment.originalDoc ? `Origem: ${payment.originalDoc}` : "",
    payment.rectificationReason ? `Motivo: ${payment.rectificationReason}` : "",
    payment.creditedBy ? `Estado: anulado por ${payment.creditedBy}` : "",
    "------------------------------",
    ...payment.items.map((item) => `${item.qty}x ${item.name} ${euro.format(item.total)}`),
    "------------------------------",
    `Subtotal: ${euro.format(payment.subtotal)}`,
    `Desconto: ${euro.format(payment.discount)}`,
    `Total: ${euro.format(payment.total)}`,
    `Método: ${payment.method}`,
  ].join("\n");
}

function operationalReceipt(payment) {
  const summary = payment.summary || emptyCashSummary(payment.total);
  const lines = [
    "POS ESCOLA RESTAURANTE",
    "Documento de treino sem valor fiscal",
    `${payment.docNumber || ""} · ${docTypeName(payment.docType || "AC")}`,
    `${date(payment.paidAt)} · Caixa`,
    `Operador: ${staff(payment.staffId).name}`,
    "",
    "RESUMO DE CAIXA",
    `Abertura: ${date(summary.openedAt || payment.paidAt)}`,
    summary.closedAt ? `Fecho: ${date(summary.closedAt)}` : "Fecho: --",
    `Fundo inicial: ${euro.format(summary.openingFloat || 0)}`,
    `Vendas do turno: ${euro.format(summary.salesTotal || 0)}`,
    `Movimentos: ${euro.format(summary.movementsTotal || 0)}`,
    `Valor esperado: ${euro.format(summary.expectedCash || payment.total || 0)}`,
    "",
    "DOCUMENTOS EMITIDOS",
    ...receiptObjectLines(summary.documentCounts, false),
    "",
    "MEIOS DE PAGAMENTO",
    ...receiptObjectLines(summary.paymentTotals, true),
    "",
    "IVA POR TAXA",
    ...receiptObjectLines(summary.vatTotals, true),
    "",
    "MOVIMENTOS DE CAIXA",
    ...(summary.movementRows?.length ? summary.movementRows.map((row) => `${row.Hora} ${row.Tipo} ${euro.format(row.Valor)} · ${row.Nota}`) : ["Sem movimentos"]),
    "------------------------------",
    `Total documento: ${euro.format(payment.total || 0)}`,
    "Método: Caixa",
  ];
  return lines.join("\n");
}

function receiptObjectLines(rows = {}, money = true) {
  const entries = Object.entries(rows || {});
  if (!entries.length) return ["Sem dados"];
  return entries.map(([key, value]) => `${key}: ${money ? euro.format(value) : value}`);
}

function saveNote() {
  const order = selectedOrder();
  const item = order?.lines.find((lineItem) => lineItem.id === state.selectedLineId);
  if (item) item.note = document.querySelector("[data-note-text]").value.trim();
  state.modal = null;
  save();
  render();
}

function saveDiscount() {
  const order = selectedOrder();
  if (order) order.discount = Math.min(100, Math.max(0, Number(document.querySelector("[data-discount-value]").value || 0)));
  state.modal = null;
  save();
  render();
}

function transferTable() {
  const order = selectedOrder();
  if (order) {
    order.tableId = document.querySelector("[data-transfer-target]").value;
    state.selectedTableId = order.tableId;
  }
  state.modal = null;
  save();
  render();
}

function splitOrder() {
  const order = selectedOrder();
  const target = document.querySelector("[data-split-target]")?.value;
  const selected = [...document.querySelectorAll("[data-split-line]:checked")].map((item) => item.value);
  if (!order || !target || !selected.length) return;
  const moved = order.lines.filter((item) => selected.includes(item.id));
  order.lines = order.lines.filter((item) => !selected.includes(item.id));
  state.orders.push({ id: crypto.randomUUID(), tableId: target, staffId: state.activeStaffId, openedAt: new Date().toISOString(), discount: 0, status: "open", lines: moved });
  state.modal = null;
  save();
  render();
}

function saveCash() {
  state.cashMovements.push({
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    type: document.querySelector("[data-cash-type]").value,
    amount: Number(document.querySelector("[data-cash-amount]").value || 0),
    note: document.querySelector("[data-cash-note]").value || "Sem nota",
  });
  state.modal = null;
  save();
  render();
}

function cashBlockedMessage(action) {
  const openOrders = openTableOrders();
  if (!openOrders.length) return "";
  return `Não é possível ${action} a caixa com mesas abertas: ${openOrders.map((order) => table(order.tableId).name).join(", ")}.`;
}

function openCash() {
  const message = cashBlockedMessage("abrir");
  if (message) return alert(message);
  setState({ modal: "openCash" });
}

function closeCash() {
  const message = cashBlockedMessage("fechar");
  if (message) return alert(message);
  const now = new Date().toISOString();
  const docs = todayPayments().filter((doc) => !doc.operational);
  const sales = docs.filter((doc) => !doc.operational).reduce((sum, doc) => sum + doc.total, 0);
  const movements = state.cashMovements.reduce((sum, item) => sum + (item.type === "Entrada" ? item.amount : -item.amount), 0);
  const expected = state.cashFloat + sales + movements;
  state.cashOpen = false;
  state.cashDocuments.push(cashDocument("FC", expected, `Fecho de caixa · vendas ${euro.format(sales)}`, now, buildCashSummary(now, docs, sales, movements, expected)));
  save();
  render();
}

function openCashWithFloat() {
  const message = cashBlockedMessage("abrir");
  if (message) return alert(message);
  const now = new Date().toISOString();
  const amount = Math.max(0, Number(document.querySelector("[data-opening-float]").value || 0));
  const note = document.querySelector("[data-opening-note]").value.trim() || "Abertura de caixa";
  state.cashOpen = true;
  state.cashOpenedAt = now;
  state.cashFloat = amount;
  state.cashDocuments.push(cashDocument("AC", amount, note, now, emptyCashSummary(amount)));
  state.modal = null;
  save();
  render();
}

function buildCashSummary(now, docs, sales, movements, expected) {
  const vatTotals = {};
  docs.forEach((doc) => Object.entries(doc.vat || {}).forEach(([rate, amount]) => {
    vatTotals[`IVA ${rate}%`] = (vatTotals[`IVA ${rate}%`] || 0) + amount;
  }));
  return {
    openedAt: state.cashOpenedAt,
    closedAt: now,
    openingFloat: state.cashFloat,
    salesTotal: sales,
    movementsTotal: movements,
    expectedCash: expected,
    documentCounts: group(docs, (doc) => `${doc.docType} · ${docTypeName(doc.docType)}`, () => 1),
    paymentTotals: group(docs, (doc) => doc.method, (doc) => doc.total),
    vatTotals,
    movementRows: state.cashMovements.map((item) => ({ Hora: time(item.at), Tipo: item.type, Valor: item.amount, Nota: item.note })),
  };
}

function saveManage() {
  if (state.managementTab === "produtos") {
    const next = readProductForm({ id: crypto.randomUUID() });
    if (next.name && next.price > 0) state.products.push(next);
  }
  if (state.managementTab === "familias") {
    const { type, item } = readFamilyForm();
    if (item.name && type === "category") state.categories.push({ id: crypto.randomUUID(), name: item.name, color: item.color, station: item.station });
    if (item.name && type === "subcategory") state.subcategories.push({ id: crypto.randomUUID(), name: item.name, categoryId: item.categoryId, station: item.station });
  }
  if (state.managementTab === "mesas") {
    const name = document.querySelector("[data-new-name]").value.trim();
    if (name) state.tables.push({ id: crypto.randomUUID(), name, zone: document.querySelector("[data-new-zone]").value || "Sala", seats: Number(document.querySelector("[data-new-seats]").value || 4), status: "free" });
  }
  if (state.managementTab === "equipa") {
    const name = document.querySelector("[data-new-name]").value.trim();
    if (name) state.staff.push({ id: crypto.randomUUID(), name, role: document.querySelector("[data-new-role]").value, pin: String(Math.floor(1000 + Math.random() * 8999)) });
  }
  state.modal = null;
  save();
  render();
}

function saveFamily() {
  const { type, item } = readFamilyForm();
  const collection = type === "category" ? state.categories : state.subcategories;
  const existing = collection.find((entry) => entry.id === state.editingFamilyId);
  if (existing) {
    if (type === "category") Object.assign(existing, { name: item.name, color: item.color, station: item.station });
    else Object.assign(existing, { name: item.name, categoryId: item.categoryId, station: item.station });
  }
  state.modal = null;
  state.editingFamilyId = null;
  state.editingFamilyType = null;
  save();
  render();
}

function readFamilyForm() {
  return {
    type: document.querySelector("[data-family-type]").value,
    item: {
      name: document.querySelector("[data-family-name]").value.trim(),
      categoryId: document.querySelector("[data-family-parent]").value,
      station: normalizeStation(document.querySelector("[data-family-station]").value),
      color: document.querySelector("[data-family-color]").value || "#126e61",
    },
  };
}

function saveProduct() {
  const item = state.products.find((p) => p.id === state.editingProductId);
  if (!item) return;
  Object.assign(item, readProductForm(item));
  state.modal = null;
  state.editingProductId = null;
  save();
  render();
}

function readProductForm(base) {
  const categoryId = document.querySelector("[data-product-category]").value;
  const subcategoryId = document.querySelector("[data-product-subcategory]").value;
  const category = state.categories.find((cat) => cat.id === categoryId);
  const station = normalizeStation(document.querySelector("[data-product-station]").value || category.station);
  return normalizeProduct({
    ...base,
    name: document.querySelector("[data-product-name]").value.trim(),
    plu: document.querySelector("[data-product-plu]").value.trim() || base.id.toUpperCase(),
    price: Number(document.querySelector("[data-product-price]").value || 0),
    cost: Number(document.querySelector("[data-product-cost]").value || 0),
    categoryId,
    subcategoryId,
    vat: Number(document.querySelector("[data-product-vat]").value || 13),
    station,
    printer: document.querySelector("[data-product-printer]").value.trim() || (station === "bar" ? "Bar" : "Cozinha quente"),
    prepTime: Number(document.querySelector("[data-product-prep]").value || 10),
    stock: Number(document.querySelector("[data-product-stock]").value || 0),
    modifiers: document.querySelector("[data-product-modifiers]").value.trim(),
    allergens: document.querySelector("[data-product-allergens]").value.trim(),
    active: document.querySelector("[data-product-active]").checked,
  });
}

function exportReport(format) {
  const rows = reportRows(state.reportType);
  const title = reportName(state.reportType);
  if (!rows.length) return alert("Sem dados para emitir este relatório.");
  if (format === "csv") return downloadFile(`${fileSlug(title)}.csv`, toCsv(rows), "text/csv;charset=utf-8");
  if (format === "xls") return downloadFile(`${fileSlug(title)}.xls`, toExcelHtml(rows, title), "application/vnd.ms-excel;charset=utf-8");
  return printPdfReport(rows, title);
}

function toCsv(rows) {
  const keys = Object.keys(rows[0]).filter((key) => key !== "Aceder");
  return [keys.join(";"), ...rows.map((row) => keys.map((key) => csvCell(row[key])).join(";"))].join("\n");
}

function csvCell(value) {
  const text = typeof value === "number" ? String(value).replace(".", ",") : String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function toExcelHtml(rows, title) {
  const keys = Object.keys(rows[0]).filter((key) => key !== "Aceder");
  return `
    <html><head><meta charset="utf-8"></head><body>
      <h1>${escapeHtml(title)}</h1>
      <table border="1">
        <thead><tr>${keys.map((key) => `<th>${escapeHtml(key)}</th>`).join("")}</tr></thead>
        <tbody>${rows.map((row) => `<tr>${keys.map((key) => `<td>${escapeHtml(formatReportCell(row[key], key))}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </body></html>
  `;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function printPdfReport(rows, title) {
  const keys = Object.keys(rows[0]).filter((key) => key !== "Aceder");
  const win = window.open("", "_blank", "width=900,height=700");
  if (!win) return alert("O browser bloqueou a janela de PDF. Permite pop-ups para emitir o relatório.");
  win.document.write(`
    <!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
    <style>
      body{font-family:Arial,sans-serif;margin:28px;color:#1b1f23}
      h1{font-size:22px;margin:0 0 4px}
      p{margin:0 0 18px;color:#667}
      table{width:100%;border-collapse:collapse;font-size:12px}
      th,td{border:1px solid #ccd;padding:7px;text-align:left}
      th{background:#eef2f0}
      @media print{button{display:none}}
    </style></head><body>
      <button onclick="window.print()">Imprimir / Guardar PDF</button>
      <h1>${escapeHtml(title)}</h1>
      <p>POS Escola Restaurante · ${date(new Date().toISOString())}</p>
      <table><thead><tr>${keys.map((key) => `<th>${escapeHtml(key)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${keys.map((key) => `<td>${escapeHtml(formatReportCell(row[key], key))}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <script>setTimeout(() => window.print(), 300)</script>
    </body></html>
  `);
  win.document.close();
}

function printDocument(paymentId) {
  const payment = allDocuments().find((item) => item.id === paymentId);
  if (!payment) return;
  const win = window.open("", "_blank", "width=760,height=700");
  if (!win) return alert("O browser bloqueou a janela de impressão/PDF.");
  win.document.write(`
    <!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(payment.docNumber || "Documento")}</title>
    <style>
      body{font-family:Arial,sans-serif;margin:28px;color:#1b1f23}
      pre{white-space:pre-wrap;font-family:Consolas,monospace;border:1px dashed #889;padding:14px;background:#f7f7f4}
      table{width:100%;border-collapse:collapse;font-size:12px;margin-top:14px}
      th,td{border:1px solid #ccd;padding:7px;text-align:left}
      th{background:#eef2f0}
      @media print{button{display:none}}
    </style></head><body>
      <button onclick="window.print()">Imprimir / Guardar PDF</button>
      <pre>${escapeHtml(receipt(payment))}</pre>
      <table><thead><tr><th>Qnt</th><th>Descrição</th><th>Total</th></tr></thead>
      <tbody>${payment.items.map((item) => `<tr><td>${item.qty}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(euro.format(item.total))}</td></tr>`).join("")}</tbody></table>
      <script>setTimeout(() => window.print(), 300)</script>
    </body></html>
  `);
  win.document.close();
}

function statusLabel(status) {
  return { free: "Livre", open: "Conta aberta", pending: "Por enviar", sent: "Por aceitar", preparing: "Em produção", ready: "Pronto a servir", late: "Atrasada" }[status] || status;
}

function statusLine(status) {
  return { new: "por enviar", sent: "por aceitar", preparing: "em produção", ready: "pronto", paid: "pago" }[status] || status;
}

function attr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function fileSlug(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function tabLabel(tab) {
  return { produtos: "Produtos", familias: "Famílias", mesas: "Mesas", equipa: "Equipa", config: "Configuração" }[tab];
}

function permissions(role) {
  return {
    Gerente: "Todos os módulos, descontos, relatórios e gestão",
    Mesa: "Sala, pedidos e consulta de cozinha",
    Caixa: "Pagamentos, caixa e recibos",
    Cozinha: "KDS e conclusão de pedidos",
  }[role] || "Operação básica";
}

function time(iso) {
  return new Date(iso).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
}

function date(iso) {
  return new Date(iso).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" });
}

render();
