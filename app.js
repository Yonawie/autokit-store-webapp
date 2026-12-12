const PRODUCTS = [
  {
    id: 1,
    cat: "tg",
    catLabel: "Telegram-бот",
    tag: "Хит",
    tagHot: true,
    icon: "🤖",
    name: "Multi-AI Telegram Bot v1.1",
    desc: "Готовый коммерческий ИИ-бот с выбором нейросетей (GPT-4o, Claude 3.5, Gemini 2.5, DeepSeek), распознаванием фото (Vision), генерацией картинок и 4 платёжными системами.",
    features: [
      "GPT-4o, Claude, Gemini, DeepSeek + Vision + картинки",
      "Память диалога, пресеты ролей и реферальная система",
      "4 платёжки: Stars, ЮKassa, CrystalPay СБП, CryptoBot",
      "Запуск в 1 клик (start.bat) + Docker + инструкция"
    ],
    priceRub: 990,
    priceStars: 550,
    priceUsdt: 11
  },
  {
    id: 2,
    cat: "tg",
    catLabel: "Telegram-бот",
    tag: "Популярное",
    tagHot: true,
    icon: "🛍️",
    name: "Digital Shop Bot v1.1",
    desc: "Полноценный магазин цифровых товаров в Telegram с автовыдачей ключей и ссылок, админкой внутри бота (/admin), промокодами и 4 платёжными системами.",
    features: [
      "Каталог, автовыдача уникальных ключей или ссылок",
      "Управление товарами и рассылками прямо через /admin",
      "Промокоды, уведомления о продажах и малом остатке",
      "Запуск в 1 клик (start.bat) + Docker + инструкция"
    ],
    priceRub: 990,
    priceStars: 550,
    priceUsdt: 11
  },
  {
    id: 8,
    cat: "ai",
    catLabel: "AI для Windows",
    tag: "Флагман",
    tagHot: true,
    icon: "🌐",
    name: "Приватный ИИ-браузер Browse (.exe)",
    desc: "Нативный десктопный AI-браузер для Windows 11 (один файл .exe 9.7 МБ на WebView2 — все сайты открываются нативно без ограничений iframe).",
    features: [
      "Любые сайты без iframe (Google, Яндекс, VK, YouTube, банки)",
      "Локальные модели (llama-server GGUF) и API (OpenRouter, ProxyAPI, OpenAI)",
      "AdBlock Shield, антифишинг, инспектор куки, нулевая телеметрия",
      "Запуск в 1 клик (start_browse.bat) + README"
    ],
    priceRub: 1490,
    priceStars: 790,
    priceUsdt: 16
  },
  {
    id: 6,
    cat: "discord",
    catLabel: "Discord-бот",
    tag: "4-в-1",
    tagHot: false,
    icon: "🛡️",
    name: "Discord Ticket & Mod Bot v1.0",
    desc: "Универсальный комбайн для Discord-сервера: тикеты поддержки, модерация, приветствия, логи и временные голосовые каналы.",
    features: [
      "Удобная система тикетов по кнопкам и каналам",
      "Автомодерация, варны, баны и журнал событий",
      "Временные голосовые каналы для участников",
      "Чистый Python-код + инструкция по запуску"
    ],
    priceRub: 590,
    priceStars: 350,
    priceUsdt: 7
  },
  {
    id: 7,
    cat: "discord",
    catLabel: "Discord-бот",
    tag: "Комьюнити",
    tagHot: false,
    icon: "🏆",
    name: "Discord Economy & Levels Bot v1.0",
    desc: "Игровая экономика и система уровней XP за активность на Discord-сервере с рейтингом участников и магазином ролей.",
    features: [
      "Начисление XP и уровней за сообщения и активность",
      "Внутренняя валюта, ежедневные бонусы и лидерборд",
      "Магазин ролей за игровую валюту",
      "Простая настройка + инструкция по запуску"
    ],
    priceRub: 590,
    priceStars: 350,
    priceUsdt: 7
  },
  {
    id: 3,
    cat: "tg",
    catLabel: "Telegram-бот",
    tag: "Монетизация",
    tagHot: false,
    icon: "🔐",
    name: "TG Sub Channel Bot v1.0",
    desc: "Бот платных подписок на закрытый Telegram-канал с тарифами, учётом сроков доступа, напоминаниями и автоудалением просроченных.",
    features: [
      "Гибкие тарифы и контроль сроков подписки",
      "Автоматические уведомления об истечении",
      "Удаление неоплативших участников из канала",
      "Готовая структура + инструкция"
    ],
    priceRub: 490,
    priceStars: 290,
    priceUsdt: 6
  },
  {
    id: 4,
    cat: "tg",
    catLabel: "Telegram-бот",
    tag: "Трафик",
    tagHot: false,
    icon: "🎁",
    name: "TG Giveaway Bot v1.0",
    desc: "Бот для проведения розыгрышей в Telegram с автоматической проверкой подписки на спонсорские каналы и выбором победителей.",
    features: [
      "Проверка подписки на один или несколько каналов",
      "Учёт участников и честный выбор победителей",
      "Удобная админка и защита от накруток",
      "Запуск в 1 клик + инструкция"
    ],
    priceRub: 390,
    priceStars: 250,
    priceUsdt: 5
  },
  {
    id: 5,
    cat: "tg",
    catLabel: "Telegram-бот",
    tag: "Старт",
    tagHot: false,
    icon: "💬",
    name: "TG Feedback Bot v1.0",
    desc: "Лёгкий и надёжный бот обратной связи и приёма заявок с пересылкой сообщений админу и быстрым ответом клиенту прямо из чата.",
    features: [
      "Приём заявок, вопросов и медиа от клиентов",
      "Мгновенная пересылка в чат менеджеров или админу",
      "Удобные ответы клиентам без переключения окон",
      "Простой запуск + инструкция"
    ],
    priceRub: 290,
    priceStars: 190,
    priceUsdt: 4
  },
  {
    id: 11,
    cat: "auto",
    catLabel: "Скрипт автоматизации",
    tag: "Новинка",
    tagHot: true,
    icon: "📰",
    name: "ИИ-автопостинг в Telegram",
    desc: "Автоматическое наполнение Telegram-канала: берёт материалы из RSS-лент или папки queue/, делает уникальный ИИ-рерайт и публикует по расписанию.",
    features: [
      "RSS-ленты + локальные черновики queue/*.txt",
      "ИИ-рерайт (OpenAI, DeepSeek, OpenRouter, ProxyAPI)",
      "Защита от дублей SQLite и inline-кнопка в посте",
      "Режим DRY_RUN + запуск в 1 клик (start.bat)"
    ],
    priceRub: 990,
    priceStars: 550,
    priceUsdt: 11
  },
  {
    id: 12,
    cat: "auto",
    catLabel: "Скрипт автоматизации",
    tag: "Новинка",
    tagHot: true,
    icon: "🎨",
    name: "Генератор каруселей через ИИ",
    desc: "Превращает тему или текст в 6–10 стильных PNG-слайдов 1080×1350 (4:5) для Telegram, Instagram и VK. Работает с ИИ и полностью офлайн.",
    features: [
      "Генерация структуры через ИИ или офлайн из текста",
      "Верстка 1080×1350 с переносом строк и нумерацией",
      "3 темы оформления (dark, light, ocean) + свой фон",
      "Бейдж, ник автора + запуск в 1 клик (start.bat)"
    ],
    priceRub: 1190,
    priceStars: 650,
    priceUsdt: 13
  },
  {
    id: 13,
    cat: "auto",
    catLabel: "Скрипт автоматизации",
    tag: "Хит",
    tagHot: true,
    icon: "🎬",
    name: "Автомонтаж Shorts / TikTok (ffmpeg)",
    desc: "Пакетная сборка вертикальных роликов 1080×1920 (9:16) из ваших нарезок с музыкой и размытым фоном — локально, без водяных знаков и подписок.",
    features: [
      "Автоформат 1080×1920 (blur-фон или кроп)",
      "Пакетная сборка десятков роликов за один запуск",
      "Автоматическое наложение музыки из папки music/",
      "Локальный рендер ffmpeg + start.bat и README"
    ],
    priceRub: 1290,
    priceStars: 700,
    priceUsdt: 14
  },
  {
    id: 14,
    cat: "auto",
    catLabel: "Скрипт автоматизации",
    tag: "Маркетинг",
    tagHot: false,
    icon: "📊",
    name: "B2B-парсер контактов в Excel",
    desc: "Асинхронный сбор открытых контактов с сайтов компаний прямо в оформленный Excel (.xlsx): Email, телефоны, Telegram, WhatsApp и VK.",
    features: [
      "Email, телефоны РФ, Telegram, WhatsApp, VK, title",
      "Очистка мусорных адресов и удаление дубликатов",
      "Готовый .xlsx с цветной шапкой и автофильтром",
      "Высокая скорость aiohttp + запуск через start.bat"
    ],
    priceRub: 790,
    priceStars: 430,
    priceUsdt: 9
  }
];

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor("#0b0d14");
    tg.setBackgroundColor("#0b0d14");
  } catch (_) {}
}

let activeCategory = "all";
let searchQuery = "";
let selectedProduct = null;

const gridEl = document.getElementById("catalog-grid");
const emptyEl = document.getElementById("empty-state");
const modalEl = document.getElementById("product-modal");
const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

function haptic() {
  try {
    tg?.HapticFeedback?.impactOccurred("light");
  } catch (_) {}
}

function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.cat === activeCategory;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.catLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    gridEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");
  gridEl.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="card-top">
          <span class="card-cat">${p.catLabel}</span>
          <span class="card-tag ${p.tagHot ? "hot" : ""}">${p.tag}</span>
        </div>
        <div class="card-title-row">
          <div class="card-icon">${p.icon}</div>
          <div>
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.desc}</p>
          </div>
        </div>
        <div class="card-bottom">
          <div class="price-group">
            <span class="price-rub">${p.priceRub.toLocaleString("ru-RU")} ₽</span>
            <span class="price-stars">${p.priceStars} ⭐</span>
          </div>
          <button class="btn-open" type="button">Подробнее</button>
        </div>
      </article>
    `
    )
    .join("");

  gridEl.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.id);
      openModal(PRODUCTS.find((x) => x.id === id));
    });
  });
}

function openModal(product) {
  if (!product) return;
  haptic();
  selectedProduct = product;
  document.getElementById("modal-cat").textContent = product.catLabel;
  const tagEl = document.getElementById("modal-tag");
  tagEl.textContent = product.tag;
  tagEl.className = `card-tag ${product.tagHot ? "hot" : ""}`;
  document.getElementById("modal-title").textContent = `${product.icon} ${product.name}`;
  document.getElementById("modal-desc").textContent = product.desc;
  document.getElementById("modal-features").innerHTML = product.features
    .map((f) => `<div class="feature-item"><span class="feature-check">✓</span><span>${f}</span></div>`)
    .join("");
  document.getElementById("modal-price-rub").textContent = `${product.priceRub.toLocaleString("ru-RU")} ₽`;
  document.getElementById("modal-price-stars").textContent = `${product.priceStars} Telegram Stars ⭐`;
  document.getElementById("modal-price-usdt").textContent = `≈ ${product.priceUsdt} USDT`;
  document.getElementById("btn-sbp-amount").textContent = `${product.priceRub.toLocaleString("ru-RU")} ₽`;
  document.getElementById("btn-stars-amount").textContent = `${product.priceStars} ⭐`;
  modalEl.classList.remove("hidden");
}

function closeModal() {
  modalEl.classList.add("hidden");
}

function triggerPurchase(method) {
  if (!selectedProduct) return;
  haptic();
  const botLink = `https://t.me/autokit_store_bot?start=buy_${selectedProduct.id}_${method}`;

  // Use Telegram native deep-link when opened via Menu Button / Inline WebApp
  if (tg && typeof tg.openTelegramLink === "function" && tg.initData) {
    tg.openTelegramLink(botLink);
    setTimeout(() => {
      try { tg.close(); } catch (_) {}
    }, 150);
    return;
  }

  // Fallback preview outside Telegram
  showToast(`Открытие оплаты (${method === "sbp" ? "СБП" : "Stars"}) в @autokit_store_bot`);
  setTimeout(() => window.open(botLink, "_blank"), 600);
}

document.getElementById("modal-close").addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});
document.getElementById("btn-pay-sbp").addEventListener("click", () => triggerPurchase("sbp"));
document.getElementById("btn-pay-stars").addEventListener("click", () => triggerPurchase("stars"));

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.getElementById("category-chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  haptic();
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  renderCatalog();
});

renderCatalog();
