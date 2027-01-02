document.documentElement.classList.add('js');
    // Theme management: Light Air (Вариант 2) default, optional Dark toggle persisted in localStorage
    function applyTheme(mode) {
      const isDark = mode === 'dark';
      if (isDark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isDark ? '#080d14' : '#f5f7f6');
      const sun = document.getElementById('themeIconSun');
      const moon = document.getElementById('themeIconMoon');
      const btn = document.getElementById('themeToggleBtn');
      if (sun && moon) {
        sun.classList.toggle('hidden', !isDark);
        moon.classList.toggle('hidden', isDark);
      }
      if (btn) btn.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    }
    try {
      const savedTheme = localStorage.getItem('marzha2_theme_v2');
      if (savedTheme === 'dark') applyTheme('dark');
      else applyTheme('light');
    } catch (e) { applyTheme('light'); }
    const _tBtn = document.getElementById('themeToggleBtn');
    if (_tBtn) {
      _tBtn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('marzha2_theme_v2', next); } catch (e) {}
      });
    }

    const STORAGE_PREFIX = 'marzha2_calc_v2_';
    const CONTACT_EMAIL = 'help@marzha2.ru';
    const SITE_URL = 'https://marzha2.ru/';      // Заполняется при релизной сборке: https://marzha2.ru/
    const SALES_OPEN = false; // Включим true после подключения Robokassa

    const PRO_OFFERS = {
      craft:  { title: 'Маржа 2.0 PRO: Производство, мебель и крафт', format: '6 листов · до 150 позиций', price: '990 ₽', url: '#pay-craft', file: 'Маржа_2.0_PRO_1_Крафт_и_Производство.xlsx' },
      food:   { title: 'Маржа 2.0 PRO: Кондитерка и Общепит (ТТК)', format: '7 листов с ТТК · до 150 позиций', price: '990 ₽', url: '#pay-food', file: 'Маржа_2.0_PRO_2_Кондитерка_ТТК.xlsx' },
      ecom:   { title: 'Маржа 2.0 PRO: Маркетплейсы WB / Ozon', format: '6 листов · до 150 SKU', price: '990 ₽', url: '#pay-ecom', file: 'Маржа_2.0_PRO_3_Маркетплейсы_WB_Ozon.xlsx' },
      beauty: { title: 'Маржа 2.0 PRO: Услуги, ремонт и выезд', format: '6 листов · до 150 услуг', price: '990 ₽', url: '#pay-beauty', file: 'Маржа_2.0_PRO_4_Услуги_и_Выезд.xlsx' },
      pvd:    { title: 'Маржа 2.0 PRO: Смеси, полимеры и ПВД (%)', format: '7 листов (% и отходы) · до 150 позиций', price: '990 ₽', url: '#pay-pvd', file: 'Маржа_2.0_PRO_5_Рецептура_Процент_ПВД_Смеси.xlsx' },
      bundle: { title: 'Библиотека ALL-IN: все 5 бизнес-моделей', format: '5 систем · 5 файлов Excel (.xlsx)', price: '2 490 ₽', url: '#pay-bundle', file: 'Маржа_2.0_ALL_IN_5_моделей.zip' }
    };

    const PRO_CHIPS = [
      { key: 'craft',  short: 'Мебель и Крафт (6 л.)' },
      { key: 'ecom',   short: 'WB / Ozon (6 л.)' },
      { key: 'food',   short: 'Торты / ТТК (7 л.)' },
      { key: 'beauty', short: 'Услуги / Ремонт (6 л.)' },
      { key: 'pvd',    short: 'Смеси / ПВД % (7 л.)' }
    ];

    const CAT_ICONS = {
      mebel:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="15" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M12 4v15M8 11h1M15 11h1M5 19v2M19 19v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
      ecom:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" stroke-width="1.9"/></svg>',
      food:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 13h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6z" stroke="currentColor" stroke-width="1.9"/><path d="M6 13V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M12 3v4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
      craft:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.2 5.3L20 10.5l-5.8 2.2L12 18l-2.2-5.3L4 10.5l5.8-2.2L12 3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
      beauty: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.9"/><path d="M12 7.5V12l3.2 2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
      pvd:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 3h6M10 3v5.5L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.5V3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 14.5h9" stroke="currentColor" stroke-width="1.7"/></svg>'
    };

    const CATEGORIES = [
      {
        id: 'mebel', proKey: 'craft', label: 'Мебель и столярка', short: 'Мебель (6 л.)',
        tag: 'ЛДСП, распил, сборка', defaultMode: 'batch',
        arch: 'standard', archLabel: 'Производство · 6 листов', unit: 'изд.',
        brand: 'Мастерская «НордВуд»', product: 'Шкаф-купе 220×160 см (ЛДСП + Blum)',
        baseCost: 24500, price: 62000, monthQty: 12, batchQty: 1, batchDiscount: 0, fixedMonthly: 110000, tax: 6,
        extras: [
          { on: true, name: 'Фурнитура и направляющие', type: 'unit', val: 4800 },
          { on: true, name: 'Распил, кромка и присадка', type: 'unit', val: 3200 },
          { on: true, name: 'Сборка и монтаж (мастеру %)', type: 'pct', val: 12 },
          { on: true, name: 'Доставка и подъём на объект', type: 'order', val: 3500 },
          { on: true, name: 'Эквайринг / реклама', type: 'pct', val: 4 }
        ]
      },
      {
        id: 'ecom', proKey: 'ecom', label: 'WB / Ozon', short: 'WB / Ozon (6 л.)',
        tag: 'Выкуп, логистика, ДРР', defaultMode: 'unit',
        arch: 'standard', archLabel: 'Юнит-экономика · 6 листов', unit: 'шт.',
        brand: 'Магазин «Nord Home»', product: 'Органайзер для кухни складной',
        baseCost: 340, price: 1290, monthQty: 300, batchQty: 150, batchDiscount: 0, fixedMonthly: 60000, tax: 6,
        extras: [
          { on: true, name: 'Логистика МП (с учётом возвратов)', type: 'unit', val: 103 },
          { on: true, name: 'Хранение на складе МП', type: 'unit', val: 18 },
          { on: true, name: 'Комиссия WB / Ozon', type: 'pct', val: 19 },
          { on: true, name: 'Реклама внутри площадки (ДРР)', type: 'pct', val: 8 },
          { on: true, name: 'Эквайринг + брак на складе', type: 'pct', val: 3.5 }
        ]
      },
      {
        id: 'food', proKey: 'food', label: 'Торты и Общепит', short: 'Торты / ТТК (7 л.)',
        tag: 'ТТК г/мл + ужарка', defaultMode: 'batch',
        arch: 'recipe_weight', archLabel: 'Рецептура ТТК · 7 листов', unit: 'кг / порц.',
        brand: 'Кондитерская «Ваниль»', product: 'Торт «Наполеон» (1 кг)',
        baseCost: 629, price: 2400, monthQty: 80, batchQty: 10, batchDiscount: 5, fixedMonthly: 45000, tax: 6,
        recipe: [
          { name: 'Сливки 33% натуральные', unitPrice: 680, qty: 320, loss: 5 },
          { name: 'Масло сливочное 82,5%', unitPrice: 1150, qty: 180, loss: 3 },
          { name: 'Мука в/с + сахар + яйца', unitPrice: 240, qty: 500, loss: 8 },
          { name: 'Ваниль натуральная и декор', unitPrice: 1800, qty: 30, loss: 5 }
        ],
        extras: [
          { on: true, name: 'Коробка, подложка, лента', type: 'unit', val: 145 },
          { on: true, name: 'Работа кондитера (сдельная)', type: 'unit', val: 450 },
          { on: true, name: 'Мелкие расходники / логистика', type: 'unit', val: 40 },
          { on: true, name: 'Эквайринг + списания', type: 'pct', val: 4 },
          { on: false, name: 'Доставка курьером на заказ', type: 'order', val: 800 }
        ]
      },
      {
        id: 'craft', proKey: 'craft', label: 'Крафт и пошив', short: 'Крафт (6 л.)',
        tag: 'Свечи, ателье, 3D', defaultMode: 'batch',
        arch: 'standard', archLabel: 'Стандарт · 6 листов', unit: 'шт.',
        brand: 'Мастерская «Тепло»', product: 'Свеча соевая в стекле 200 мл',
        baseCost: 506, price: 1290, monthQty: 150, batchQty: 30, batchDiscount: 5, fixedMonthly: 38000, tax: 6,
        extras: [
          { on: true, name: 'Упаковка (коробка + наклейка)', type: 'unit', val: 55 },
          { on: true, name: 'Мелкие расходники / логистика', type: 'unit', val: 35 },
          { on: true, name: 'Эквайринг + резерв на брак', type: 'pct', val: 4 },
          { on: true, name: 'Доставка партии до ТК', type: 'order', val: 1500 },
          { on: false, name: 'Бонус менеджеру', type: 'pct', val: 5 }
        ]
      },
      {
        id: 'beauty', proKey: 'beauty', label: 'Услуги и ремонт', short: 'Услуги / Час (6 л.)',
        tag: '% мастеру, выезд, ₽/ч', defaultMode: 'unit',
        arch: 'standard', archLabel: 'Услуги и час · 6 листов', unit: 'усл.',
        brand: 'Студия «Aura Pro»', product: 'Комплексная процедура (1,5 ч)',
        baseCost: 194, price: 2600, monthQty: 90, batchQty: 10, batchDiscount: 5, fixedMonthly: 45000, tax: 6,
        extras: [
          { on: true, name: 'Выплата мастеру (%)', type: 'pct', val: 35 },
          { on: true, name: 'Мелкие расходники на клиента', type: 'unit', val: 50 },
          { on: true, name: 'Эквайринг + сервис записи', type: 'pct', val: 5 },
          { on: false, name: 'Выезд мастера на объект', type: 'unit', val: 400 },
          { on: false, name: 'Бонус / подарок клиенту', type: 'unit', val: 100 }
        ]
      },
      {
        id: 'pvd', proKey: 'pvd', label: 'Смеси и ПВД (%)', short: 'Смеси / ПВД (7 л.)',
        tag: 'Рецептура % + отход', defaultMode: 'batch',
        arch: 'recipe_pct', archLabel: 'Рецептура % · 7 листов', unit: 'кг',
        brand: 'ООО «ПолимерПак»', product: 'Плёнка ПВД термоусадочная 75 мкр',
        baseCost: 208, price: 330, monthQty: 15000, batchQty: 1500, batchDiscount: 3, fixedMonthly: 420000, tax: 15,
        recipe: [
          { name: 'ПВД базовый LD 153', unitPrice: 190, qty: 72, loss: 4 },
          { name: 'Линейный полиэтилен LLDPE', unitPrice: 162, qty: 20, loss: 4 },
          { name: 'Скользящая / антиблок добавка', unitPrice: 380, qty: 8, loss: 4 }
        ],
        extras: [
          { on: true, name: 'Экструзия (эл-во + ЗП участка)', type: 'unit', val: 26 },
          { on: true, name: 'Упаковка партии / экосбор', type: 'unit', val: 14 },
          { on: true, name: 'Доставка партии клиенту', type: 'order', val: 12000 },
          { on: true, name: 'Бонус + резерв переналадки', type: 'pct', val: 3.5 },
          { on: false, name: 'Флексопечать (доп. передел)', type: 'unit', val: 32 }
        ]
      }
    ];

    const QUICK_PRESETS = {
      remont: {
        catId: 'beauty', mode: 'unit', tax: '6', hours: 16,
        brand: 'Бригада «МастерДом»', product: 'Укладка плитки в санузле (12 м²)',
        baseCost: 4800, price: 38000, batchQty: 1, batchDiscount: 0, monthQty: 8, fixedMonthly: 65000,
        extras: [
          { on: true, name: 'Выплата мастеру (%)', type: 'pct', val: 40 },
          { on: true, name: 'Клей, затирка, диски (расходники)', type: 'unit', val: 2400 },
          { on: true, name: 'Выезд, ГСМ и вывоз мусора', type: 'unit', val: 1800 },
          { on: true, name: 'Реклама / Авито / резерв', type: 'pct', val: 6 },
          { on: false, name: 'Аренда специнструмента', type: 'unit', val: 1500 }
        ]
      },
      poshiv: {
        catId: 'craft', mode: 'batch', tax: '6',
        brand: 'Ателье «Нить и Лён»', product: 'Платье льняное миди (пошив партии)',
        baseCost: 1350, price: 4900, batchQty: 20, batchDiscount: 10, monthQty: 60, fixedMonthly: 55000,
        extras: [
          { on: true, name: 'Фурнитура (молния, пуговицы, нитки)', type: 'unit', val: 240 },
          { on: true, name: 'Работа швеи и раскрой', type: 'unit', val: 950 },
          { on: true, name: 'Упаковка, бирка, отпаривание', type: 'unit', val: 110 },
          { on: true, name: 'Эквайринг + резерв на брак', type: 'pct', val: 4.5 },
          { on: true, name: 'Доставка партии клиенту', type: 'order', val: 2000 }
        ]
      },
      kafe: {
        catId: 'food', mode: 'unit', tax: '6',
        brand: 'Кофейня «Зерно»', product: 'Капучино 350 мл + Круассан (комбо)',
        baseCost: 112, price: 440, batchQty: 30, batchDiscount: 0, monthQty: 900, fixedMonthly: 135000,
        recipe: [
          { name: 'Кофе зерновой 100% арабика', unitPrice: 1850, qty: 18, loss: 5 },
          { name: 'Молоко 3,2% бариста', unitPrice: 115, qty: 240, loss: 6 },
          { name: 'Круассан сливочный (заготовка)', unitPrice: 680, qty: 75, loss: 4 }
        ],
        extras: [
          { on: true, name: 'Стакан, крышка, салфетка, пакет', type: 'unit', val: 24 },
          { on: true, name: 'Работа бариста (сдельная доля)', type: 'unit', val: 38 },
          { on: true, name: 'Эквайринг + списания', type: 'pct', val: 4 },
          { on: false, name: 'Сироп / альтернативное молоко', type: 'unit', val: 35 },
          { on: false, name: 'Комиссия доставки (Яндекс Еда)', type: 'pct', val: 25 }
        ]
      },
      klining: {
        catId: 'beauty', mode: 'unit', tax: '6', hours: 4,
        brand: 'Сервис «Чистый Дом»', product: 'Генеральная уборка 2-комн. кв. (55 м²)',
        baseCost: 480, price: 7900, batchQty: 1, batchDiscount: 0, monthQty: 45, fixedMonthly: 48000,
        extras: [
          { on: true, name: 'Оплата клинерам (%)', type: 'pct', val: 42 },
          { on: true, name: 'Профхимия и салфетки', type: 'unit', val: 350 },
          { on: true, name: 'Проезд / доставка пылесоса', type: 'unit', val: 450 },
          { on: true, name: 'Эквайринг + реклама', type: 'pct', val: 7 },
          { on: false, name: 'Мытьё окон (доп. опция)', type: 'unit', val: 1200 }
        ]
      },
      print3d: {
        catId: 'craft', mode: 'batch', tax: '6',
        brand: 'Студия «3D-Форма»', product: 'Корпус прибора PETG (партия 50 шт.)',
        baseCost: 145, price: 590, batchQty: 50, batchDiscount: 8, monthQty: 250, fixedMonthly: 32000,
        extras: [
          { on: true, name: 'Электричество + амортизация принтера', type: 'unit', val: 58 },
          { on: true, name: 'Постобработка и упаковка', type: 'unit', val: 45 },
          { on: true, name: 'Резерв на брак печати + эквайринг', type: 'pct', val: 7 },
          { on: true, name: 'Доставка СДЭК партии', type: 'order', val: 1200 },
          { on: false, name: '3D-моделирование (разово)', type: 'order', val: 3000 }
        ]
      },
      auto: {
        catId: 'beauty', mode: 'unit', tax: '6', hours: 5,
        brand: 'Детейлинг «БлескПро»', product: 'Химчистка салона + полировка фар',
        baseCost: 1150, price: 14500, batchQty: 1, batchDiscount: 0, monthQty: 32, fixedMonthly: 95000,
        extras: [
          { on: true, name: 'Выплата мастеру (%)', type: 'pct', val: 35 },
          { on: true, name: 'Автохимия, пасты и круги', type: 'unit', val: 850 },
          { on: true, name: 'Эквайринг + привлечение клиента', type: 'pct', val: 6 },
          { on: false, name: 'Керамика / защитный состав', type: 'unit', val: 2200 },
          { on: false, name: 'Выездная мойка / перегон', type: 'unit', val: 700 }
        ]
      },
      marzha: {
        catId: 'craft', mode: 'unit', tax: '6', priceMode: 'margin', targetPct: 35,
        brand: 'Мой магазин', product: 'Товар из прайса (пример расчёта)',
        baseCost: 500, price: 1100, batchQty: 20, batchDiscount: 0, monthQty: 120, fixedMonthly: 45000,
        extras: [
          { on: true, name: 'Упаковка и маркировка', type: 'unit', val: 50 },
          { on: true, name: 'Доставка / логистика на 1 шт.', type: 'unit', val: 70 },
          { on: true, name: 'Эквайринг / комиссия оплаты', type: 'pct', val: 2.5 },
          { on: false, name: 'Комиссия площадки / агента', type: 'pct', val: 15 },
          { on: false, name: 'Доставка партии', type: 'order', val: 1500 }
        ]
      },
      smeta: {
        catId: 'mebel', mode: 'batch', tax: '6', shotIdx: 2,
        brand: 'Мастерская «Профи»', product: 'Изготовление и монтаж под ключ',
        baseCost: 14500, price: 36000, batchQty: 2, batchDiscount: 5, monthQty: 12, fixedMonthly: 75000,
        extras: [
          { on: true, name: 'Расходники, крепёж, упаковка', type: 'unit', val: 2200 },
          { on: true, name: 'Работа мастера / монтаж', type: 'unit', val: 4500 },
          { on: true, name: 'Эквайринг и резерв на доделки', type: 'pct', val: 3 },
          { on: true, name: 'Доставка на объект заказчика', type: 'order', val: 2500 },
          { on: false, name: 'Замер и проектирование', type: 'order', val: 3000 }
        ]
      }
    };

    /* ==================== SAFE HELPERS & ANIMATED KPI ==================== */
    const $ = id => document.getElementById(id);
    const fmt = n => (Number.isFinite(n) ? Math.round(n) : 0).toLocaleString('ru-RU') + ' ₽';
    const fmtDec = n => (Number.isFinite(n) ? n : 0).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₽';
    const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function escHtml(s) {
      return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function parseNum(v, minVal = 0, maxVal = 1e12) {
      const n = Number(String(v ?? '').replace(',', '.'));
      if (!Number.isFinite(n)) return minVal;
      return Math.max(minVal, Math.min(maxVal, n));
    }
    function safeExcelText(s) {
      const str = String(s ?? '').replace(/^[\t\r\n]+/, '');
      if (/^[=@]/.test(str) || /^[+-](?=[A-Za-zА-Яа-я(])/.test(str) || /^[+-]\d.*[+\-*/|]/.test(str)) return ' ' + str;
      return str;
    }
    function translitFilename(str) {
      const map = {
        а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',
        о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'
      };
      return String(str ?? '')
        .toLowerCase().split('').map(ch => map[ch] !== undefined ? map[ch] : ch).join('')
        .replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 38) || 'raschet';
    }

    // Smooth 240ms easeOutCubic KPI counter (cancels previous rAF on rapid input)
    const animState = new WeakMap();
    function animateNumber(el, target, formatter) {
      if (!el) return;
      const safeTarget = Number.isFinite(target) ? target : 0;
      const prev = animState.get(el);
      if (prev && prev.raf) cancelAnimationFrame(prev.raf);
      if (reduceMotion() || !prev || Math.abs(safeTarget - prev.val) < 0.05) {
        el.textContent = formatter(safeTarget);
        animState.set(el, { val: safeTarget, raf: 0 });
        return;
      }
      const startVal = prev.val;
      const t0 = performance.now();
      const dur = 240;
      function tick(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = startVal + (safeTarget - startVal) * eased;
        el.textContent = formatter(cur);
        if (p < 1) {
          animState.set(el, { val: cur, raf: requestAnimationFrame(tick) });
        } else {
          el.textContent = formatter(safeTarget);
          animState.set(el, { val: safeTarget, raf: 0 });
        }
      }
      animState.set(el, { val: startVal, raf: requestAnimationFrame(tick) });
    }

    function pulseEl(el, cls) {
      if (!el || reduceMotion()) return;
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      clearTimeout(el._pt);
      el._pt = setTimeout(() => el.classList.remove(cls), 380);
    }

    /* ==================== ZERO-DEPENDENCY PREMIUM OOXML (.XLSX) ENGINE ==================== */
    const StyledXlsx = (() => {
      const te = new TextEncoder();
      const crcTable = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        crcTable[n] = c >>> 0;
      }
      function crc32(bytes) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
        return (crc ^ 0xFFFFFFFF) >>> 0;
      }
      function escXml(s) {
        return String(s ?? '')
          .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&apos;');
      }
      function colLetter(n) {
        let res = '';
        while (n > 0) {
          const rem = (n - 1) % 26;
          res = String.fromCharCode(65 + rem) + res;
          n = Math.floor((n - 1) / 26);
        }
        return res;
      }

      function createSheetBuilder() {
        const cells = new Map();
        const merges = [];
        const rowHeights = {};
        function put(r, c, style, kind, val, cached, mergeTo) {
          cells.set(r + ':' + c, { r, c, style, kind, val, cached });
          // CRITICAL GUARD: only emit <mergeCell> when spanning >1 cell (Excel rejects single-cell merges!)
          if (mergeTo && (mergeTo[0] > r || mergeTo[1] > c)) {
            const [r2, c2] = mergeTo;
            merges.push(colLetter(c) + r + ':' + colLetter(c2) + r2);
            for (let rr = r; rr <= r2; rr++) {
              for (let cc = c; cc <= c2; cc++) {
                if (rr !== r || cc !== c) cells.set(rr + ':' + cc, { r: rr, c: cc, style, kind: 'empty', val: '', cached: null });
              }
            }
          }
        }
        function setHeight(r, ht) { rowHeights[r] = Math.max(rowHeights[r] || 0, ht); }
        function toXml(colWidths, opts = {}) {
          const tab = opts.tab || '065F46';
          const showGrid = opts.grid === false ? '0' : '1';
          const fitPage = Boolean(opts.fitA4);
          const rowsMap = new Map();
          cells.forEach(item => {
            if (!rowsMap.has(item.r)) rowsMap.set(item.r, []);
            rowsMap.get(item.r).push(item);
          });
          const sortedRows = Array.from(rowsMap.keys()).sort((a, b) => a - b);
          const colsXml = '<cols>' + colWidths.map((w, i) => `<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('') + '</cols>';
          const rowsXml = sortedRows.map(r => {
            const items = rowsMap.get(r).sort((a, b) => a.c - b.c);
            const htAttr = rowHeights[r] ? ` ht="${rowHeights[r]}" customHeight="1"` : '';
            const cXml = items.map(it => {
              const ref = colLetter(it.c) + it.r;
              if (it.kind === 'empty') return `<c r="${ref}" s="${it.style}"/>`;
              if (it.kind === 'num') return `<c r="${ref}" s="${it.style}"><v>${Number.isFinite(it.val) ? it.val : 0}</v></c>`;
              if (it.kind === 'formula') {
                if (typeof it.cached === 'string') return `<c r="${ref}" t="str" s="${it.style}"><f>${escXml(it.val)}</f><v>${escXml(it.cached)}</v></c>`;
                if (it.cached !== null && it.cached !== undefined && Number.isFinite(it.cached)) {
                  return `<c r="${ref}" s="${it.style}"><f>${escXml(it.val)}</f><v>${it.cached}</v></c>`;
                }
                return `<c r="${ref}" s="${it.style}"><f>${escXml(it.val)}</f></c>`;
              }
              const sVal = String(it.val ?? '');
              const spaceAttr = /^\s|\s$/.test(sVal) ? ' xml:space="preserve"' : '';
              return `<c r="${ref}" t="inlineStr" s="${it.style}"><is><t${spaceAttr}>${escXml(sVal)}</t></is></c>`;
            }).join('');
            return `<row r="${r}"${htAttr}>${cXml}</row>`;
          }).join('');
          const mergesXml = merges.length
            ? `<mergeCells count="${merges.length}">` + merges.map(m => `<mergeCell ref="${m}"/>`).join('') + '</mergeCells>'
            : '';
          const sheetPr = `<sheetPr><tabColor rgb="FF${tab}"/>${fitPage ? '<pageSetUpPr fitToPage="1"/>' : ''}</sheetPr>`;
          const pageXml = fitPage
            ? '<pageMargins left="0.45" right="0.45" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="1"/>'
            : '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>';
          return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
            sheetPr +
            `<sheetViews><sheetView showGridLines="${showGrid}" workbookViewId="0"/></sheetViews>` +
            '<sheetFormatPr defaultRowHeight="22"/>' +
            colsXml + '<sheetData>' + rowsXml + '</sheetData>' + mergesXml + pageXml + '</worksheet>';
        }
        return { put, setHeight, toXml };
      }

      const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="4">
    <numFmt numFmtId="164" formatCode="#,##0&quot; ₽&quot;;-#,##0&quot; ₽&quot;;0&quot; ₽&quot;"/>
    <numFmt numFmtId="165" formatCode="0.0%"/>
    <numFmt numFmtId="166" formatCode="#,##0"/>
    <numFmt numFmtId="167" formatCode="#,##0.00&quot; ₽&quot;;-#,##0.00&quot; ₽&quot;;0.00&quot; ₽&quot;"/>
  </numFmts>
  <fonts count="14">
    <font><sz val="10"/><color rgb="FF0F172A"/><name val="Arial"/></font>
    <font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
    <font><sz val="9.5"/><color rgb="FFE2E8F0"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF78350F"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF065F46"/><name val="Arial"/></font>
    <font><b/><sz val="12"/><color rgb="FF065F46"/><name val="Arial"/></font>
    <font><sz val="10"/><color rgb="FF334155"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F172A"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF065F46"/><name val="Arial"/></font>
    <font><b/><sz val="11"/><color rgb="FF047857"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF991B1B"/><name val="Arial"/></font>
    <font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
    <font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
  </fonts>
  <fills count="14">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0F172A"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E293B"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF334155"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFFBEB"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD1FAE5"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF065F46"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFECFDF5"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF2F2"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF8FAFC"/></patternFill></fill>
  </fills>
  <borders count="8">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FF0F172A"/></left>
      <right style="thin"><color rgb="FF0F172A"/></right>
      <top style="thin"><color rgb="FF0F172A"/></top>
      <bottom style="medium"><color rgb="FF10B981"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FF64748B"/></left>
      <right style="thin"><color rgb="FF64748B"/></right>
      <top style="thin"><color rgb="FF64748B"/></top>
      <bottom style="thin"><color rgb="FF64748B"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FFD97706"/></left>
      <right style="thin"><color rgb="FFD97706"/></right>
      <top style="thin"><color rgb="FFD97706"/></top>
      <bottom style="thin"><color rgb="FFD97706"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FF10B981"/></left>
      <right style="thin"><color rgb="FF10B981"/></right>
      <top style="thin"><color rgb="FF10B981"/></top>
      <bottom style="thin"><color rgb="FF10B981"/></bottom>
    </border>
    <border>
      <left style="medium"><color rgb="FF065F46"/></left>
      <right style="medium"><color rgb="FF065F46"/></right>
      <top style="medium"><color rgb="FF065F46"/></top>
      <bottom style="medium"><color rgb="FF065F46"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FFEF4444"/></left>
      <right style="thin"><color rgb="FFEF4444"/></right>
      <top style="thin"><color rgb="FFEF4444"/></top>
      <bottom style="thin"><color rgb="FFEF4444"/></bottom>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="36">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="5" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="10" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="6" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="8" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="166" fontId="8" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="8" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="7" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="167" fontId="7" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="8" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="8" fillId="7" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="5" fillId="8" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="6" fillId="8" borderId="6" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="9" fillId="8" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="11" fillId="12" borderId="7" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="12" fillId="2" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="13" fillId="10" borderId="6" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="13" fillId="10" borderId="6" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="10" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="167" fontId="8" fillId="11" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="8" fillId="13" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="166" fontId="8" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

      function makeZip(entries) {
        const now = new Date();
        const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
        const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
        const localParts = [];
        const centralParts = [];
        let offset = 0;
        entries.forEach(e => {
          const nameBytes = te.encode(e.name);
          const data = e.bytes;
          const crc = crc32(data);
          const lh = new Uint8Array(30 + nameBytes.length);
          const lv = new DataView(lh.buffer);
          lv.setUint32(0, 0x04034b50, true);
          lv.setUint16(4, 20, true);
          lv.setUint16(6, 0x0800, true);
          lv.setUint16(8, 0, true);
          lv.setUint16(10, dosTime, true);
          lv.setUint16(12, dosDate, true);
          lv.setUint32(14, crc, true);
          lv.setUint32(18, data.length, true);
          lv.setUint32(22, data.length, true);
          lv.setUint16(26, nameBytes.length, true);
          lv.setUint16(28, 0, true);
          lh.set(nameBytes, 30);
          localParts.push(lh, data);

          const ch = new Uint8Array(46 + nameBytes.length);
          const cv = new DataView(ch.buffer);
          cv.setUint32(0, 0x02014b50, true);
          cv.setUint16(4, 20, true);
          cv.setUint16(6, 20, true);
          cv.setUint16(8, 0x0800, true);
          cv.setUint16(10, 0, true);
          cv.setUint16(12, dosTime, true);
          cv.setUint16(14, dosDate, true);
          cv.setUint32(16, crc, true);
          cv.setUint32(20, data.length, true);
          cv.setUint32(24, data.length, true);
          cv.setUint16(28, nameBytes.length, true);
          cv.setUint16(30, 0, true);
          cv.setUint16(32, 0, true);
          cv.setUint16(34, 0, true);
          cv.setUint16(36, 0, true);
          cv.setUint32(38, 0, true);
          cv.setUint32(42, offset, true);
          ch.set(nameBytes, 46);
          centralParts.push(ch);
          offset += lh.length + data.length;
        });

        let cdSize = 0;
        centralParts.forEach(p => { cdSize += p.length; });
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, entries.length, true);
        ev.setUint16(10, entries.length, true);
        ev.setUint32(12, cdSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);

        const total = offset + cdSize + 22;
        const out = new Uint8Array(total);
        let pos = 0;
        localParts.forEach(p => { out.set(p, pos); pos += p.length; });
        centralParts.forEach(p => { out.set(p, pos); pos += p.length; });
        out.set(eocd, pos);
        return out;
      }

      function buildWorkbook(sheets, definedNames = []) {
        const ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('') +
          '</Types>';
        const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          '</Relationships>';
        const dnXml = definedNames.length
          ? '<definedNames>' + definedNames.map(d => `<definedName name="${escXml(d.name)}" localSheetId="${d.localSheetId}">${escXml(d.ref)}</definedName>`).join('') + '</definedNames>'
          : '';
        const wbXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
          sheets.map((s, i) => `<sheet name="${escXml(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('') +
          '</sheets>' + dnXml + '<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>';
        const wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          sheets.map((_, i) => `<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('') +
          `<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
          '</Relationships>';
        const entries = [
          { name: '[Content_Types].xml', bytes: te.encode(ct) },
          { name: '_rels/.rels', bytes: te.encode(rels) },
          { name: 'xl/workbook.xml', bytes: te.encode(wbXml) },
          { name: 'xl/_rels/workbook.xml.rels', bytes: te.encode(wbRels) },
          { name: 'xl/styles.xml', bytes: te.encode(STYLES_XML) },
          ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i+1}.xml`, bytes: te.encode(s.xml) }))
        ];
        return makeZip(entries);
      }

      return { createSheetBuilder, buildWorkbook };
    })();

    /* ==================== PRO PREVIEW DATA (ALL 6-7 REAL SHEETS) ==================== */
    function getPreviewSheets(catId) {
      const cat = CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
      const isRecipeWeight = cat.arch === 'recipe_weight';
      const isRecipePct = cat.arch === 'recipe_pct';

      const startTab = {
        label: '01 Старт',
        html: `<table class="preview-table"><thead><tr><th>Шаг</th><th>Что сделать за 2 минуты</th></tr></thead><tbody>
          <tr><td><strong>1. Копия</strong></td><td>Сохраните оригинал про запас и работайте в своей рабочей копии (Excel или Google)</td></tr>
          <tr><td><strong>2. Настройки</strong></td><td>Укажите реквизиты, налог (НПД / УСН / Свой % с НДС), общие расходы и цель прибыли</td></tr>
          <tr><td><strong>3. База и прайс (до 150)</strong></td><td>Внесите сырьё${cat.arch !== 'standard' ? ', рецептуры' : ''} и выберите способ цены: вручную, по марже % или по наценке %</td></tr>
          <tr><td><strong>4. КП и План-Факт</strong></td><td>Печатайте чистые КП в PDF (до 10 позиций) и ведите до 200 заказов в месяц</td></tr>
        </tbody></table>`
      };

      const settingsTab = {
        label: '02 Настройки',
        html: `<table class="preview-table"><thead><tr><th>Блок</th><th>Пример значения</th><th>На что влияет</th></tr></thead><tbody>
          <tr><td>1. Реквизиты</td><td>${escHtml(cat.brand)} · ИНН, контакты, условия</td><td>Автоподстановка в бланк КП (PDF)</td></tr>
          <tr><td>2. Налоговый режим</td><td>НПД 4%/6%, УСН 6%/15% или Свой % (УСН+НДС)</td><td>Пересчитывает налог во всей книге</td></tr>
          <tr><td>3–4. Постоянные и цель</td><td>Постоянные: ${cat.fixedMonthly.toLocaleString('ru-RU')} ₽ / мес</td><td>Уменьшают базу УСН 15% в План-Факте</td></tr>
          <tr><td>5. Базовые на 1 ${escHtml(cat.unit)}</td><td>Эквайринг %, резерв %, логистика / возвраты</td><td>Подтягиваются во все 150 строк прайса</td></tr>
        </tbody></table>`
      };

      const rawLabel = cat.id === 'ecom' ? '03 Закупка и ФФ' : (cat.id === 'beauty' ? '03 Расходники' : '03 База сырья');
      const rawTab = {
        label: rawLabel,
        html: isRecipePct
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Сырьё / полимер (до 150)</th><th>Закупка</th><th>Вес</th><th>Цена за 1 кг</th></tr></thead><tbody>
              <tr><td>POL-01</td><td>ПВД базовый LD 153</td><td>190 000 ₽</td><td>1 000 кг</td><td><strong>190,00 ₽ / кг</strong></td></tr>
              <tr><td>POL-02</td><td>Линейный полиэтилен LLDPE</td><td>162 000 ₽</td><td>1 000 кг</td><td><strong>162,00 ₽ / кг</strong></td></tr>
              <tr><td>POL-06</td><td>Скользящая добавка</td><td>9 500 ₽</td><td>25 кг</td><td><strong>380,00 ₽ / кг</strong></td></tr>
            </tbody></table>`
          : isRecipeWeight
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Ингредиент (до 150)</th><th>Закупка</th><th>Вес / объём</th><th>Цена за 1 г/мл</th></tr></thead><tbody>
              <tr><td>RAW-01</td><td>Сливки 33% натуральные</td><td>680 ₽</td><td>1 000 мл</td><td><strong>0,68 ₽ / мл</strong></td></tr>
              <tr><td>RAW-02</td><td>Масло сливочное 82,5%</td><td>1 150 ₽</td><td>1 000 г</td><td><strong>1,15 ₽ / г</strong></td></tr>
              <tr><td>RAW-03</td><td>Творожный сыр Cremette</td><td>1 680 ₽</td><td>2 000 г</td><td><strong>0,84 ₽ / г</strong></td></tr>
            </tbody></table>`
          : cat.id === 'ecom'
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Товар SKU (до 150)</th><th>Закупка партии</th><th>Шт.</th><th>Доставка+ФФ</th><th>Итого 1 шт.</th></tr></thead><tbody>
              <tr><td>SKU-01</td><td>Органайзер для кухни складной</td><td>84 000 ₽</td><td>300</td><td>18 000 ₽</td><td><strong>340 ₽</strong></td></tr>
              <tr><td>SKU-02</td><td>Набор банок для специй (6 шт.)</td><td>72 000 ₽</td><td>200</td><td>14 000 ₽</td><td><strong>430 ₽</strong></td></tr>
              <tr><td>SKU-04</td><td>Худи оверсайз (выкуп 45%)</td><td>105 000 ₽</td><td>100</td><td>11 000 ₽</td><td><strong>1 160 ₽</strong></td></tr>
            </tbody></table>`
          : cat.id === 'beauty'
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Расходник (до 150)</th><th>Закупка</th><th>Хватает на</th><th>Цена 1 прим.</th></tr></thead><tbody>
              <tr><td>MAT-01</td><td>Одноразовый набор клиента</td><td>2 200 ₽</td><td>50 шт.</td><td><strong>44,00 ₽</strong></td></tr>
              <tr><td>MAT-02</td><td>Базовые материалы (проф.)</td><td>4 800 ₽</td><td>40 прим.</td><td><strong>120,00 ₽</strong></td></tr>
              <tr><td>MAT-05</td><td>Топливо / выезд мастера</td><td>4 000 ₽</td><td>10 выездов</td><td><strong>400,00 ₽</strong></td></tr>
            </tbody></table>`
          : cat.id === 'mebel'
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Материал / фурнитура (до 150)</th><th>Закупка</th><th>Кол-во</th><th>Цена за 1 ед.</th></tr></thead><tbody>
              <tr><td>MAT-01</td><td>ЛДСП Egger 16 мм (лист 2800×2070)</td><td class="xl-in">4 900 ₽</td><td class="xl-in">5 листов</td><td class="xl-ok">4 900 ₽ / лист</td></tr>
              <tr><td>FUR-04</td><td>Направляющие Blum Tandembox</td><td class="xl-in">24 000 ₽</td><td class="xl-in">5 компл.</td><td class="xl-ok">4 800 ₽ / шт.</td></tr>
              <tr><td>WRK-02</td><td>Распил + кромка ПВХ 2 мм</td><td class="xl-in">3 200 ₽</td><td class="xl-in">1 изд.</td><td class="xl-ok">3 200 ₽ / изд.</td></tr>
            </tbody></table>`
          : `<table class="preview-table"><thead><tr><th>Артикул</th><th>Сырьё / упаковка (до 150)</th><th>Закупка</th><th>Кол-во</th><th>Цена за 1 ед.</th></tr></thead><tbody>
              <tr><td>RAW-01</td><td>Воск соевый натуральный</td><td class="xl-in">4 500 ₽</td><td class="xl-in">5 000 г</td><td class="xl-ok">0,90 ₽ / г</td></tr>
              <tr><td>RAW-02</td><td>Аромамасло (Франция)</td><td class="xl-in">3 200 ₽</td><td class="xl-in">500 мл</td><td class="xl-ok">6,40 ₽ / мл</td></tr>
              <tr><td>RAW-03</td><td>Стакан стеклянный 200 мл</td><td class="xl-in">6 500 ₽</td><td class="xl-in">100 шт.</td><td class="xl-ok">65,00 ₽ / шт.</td></tr>
            </tbody></table>`
      };

      const recipeTab = isRecipePct
        ? {
            label: '04 Рецептура (%)',
            html: `<table class="preview-table"><thead><tr><th>Продукция</th><th>Компонент</th><th>Доля (%)</th><th>Отход (%)</th><th>Сумма на 1 кг</th></tr></thead><tbody>
              <tr><td>Плёнка ПВД 75 мкр</td><td>ПВД базовый LD 153</td><td class="xl-in">72%</td><td class="xl-in">4%</td><td>142,50 ₽</td></tr>
              <tr><td>Плёнка ПВД 75 мкр</td><td>Линейный полиэтилен LLDPE</td><td class="xl-in">20%</td><td class="xl-in">4%</td><td>33,75 ₽</td></tr>
              <tr><td>Плёнка ПВД 75 мкр</td><td>Скользящая добавка</td><td class="xl-in">8%</td><td class="xl-in">4%</td><td>31,67 ₽</td></tr>
              <tr><td colspan="2" class="xl-ok">Контроль состава: OK 100%</td><td colspan="2">Автоперенос в Прайс →</td><td class="xl-ok">208 ₽ / кг</td></tr>
            </tbody></table>`
          }
        : {
            label: '04 Рецептура (ТТК)',
            html: `<table class="preview-table"><thead><tr><th>Изделие / блюдо</th><th>Ингредиент</th><th>Нетто</th><th>Потери</th><th>Брутто</th><th>Сумма (₽)</th></tr></thead><tbody>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Сливки 33% натуральные</td><td class="xl-in">320 мл</td><td class="xl-in">5%</td><td>337 мл</td><td>229 ₽</td></tr>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Масло сливочное 82,5%</td><td class="xl-in">180 г</td><td class="xl-in">3%</td><td>186 г</td><td>213 ₽</td></tr>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Мука, сахар, яйца, ваниль</td><td class="xl-in">530 г</td><td class="xl-in">8%</td><td>575 г</td><td>187 ₽</td></tr>
              <tr><td colspan="5" class="xl-ok">ИТОГО сырьё по ТТК (автоперенос в Прайс):</td><td class="xl-ok">629 ₽ / кг</td></tr>
            </tbody></table>`
          };

      const priceNum = cat.arch === 'standard' ? '04' : '05';
      const kpNum = cat.arch === 'standard' ? '05' : '06';
      const pfNum = cat.arch === 'standard' ? '06' : '07';
      const priceTab = {
        label: cat.id === 'ecom' ? `${priceNum} Юнит-экономика` : (cat.id === 'beauty' ? `${priceNum} Прайс услуг` : `${priceNum} Прайс и Прибыль`),
        html: cat.id === 'ecom'
          ? `<table class="preview-table"><thead><tr><th>SKU (до 150)</th><th>Способ цены</th><th>Цена МП</th><th>Выкуп %</th><th>Чистая прибыль</th><th>ROI %</th><th>Акция −15%</th></tr></thead><tbody>
              <tr><td>Органайзер для кухни</td><td class="xl-in">Цена вручную</td><td class="xl-in">1 290 ₽</td><td class="xl-in">88%</td><td class="xl-ok">+358 ₽ (27,8%)</td><td class="xl-ok">105%</td><td class="xl-ok">+188 ₽ ✓</td></tr>
              <tr><td>Набор банок (6 шт.)</td><td class="xl-in">По марже 25%</td><td>1 620 ₽</td><td class="xl-in">85%</td><td class="xl-ok">+405 ₽ (25,0%)</td><td class="xl-ok">94%</td><td class="xl-ok">+210 ₽ ✓</td></tr>
              <tr><td>Худи оверсайз</td><td class="xl-in">Цена вручную</td><td class="xl-in">2 890 ₽</td><td class="xl-in">45%</td><td class="xl-ok">+260 ₽ (9,0%)</td><td>22%</td><td class="xl-warn">−112 ₽ ⚠</td></tr>
            </tbody></table>`
          : cat.id === 'beauty'
          ? `<table class="preview-table"><thead><tr><th>Услуга (до 150)</th><th>Способ цены</th><th>Цена</th><th>Чистая прибыль</th><th>₽ / час</th><th>Абонемент −20%</th></tr></thead><tbody>
              <tr><td>Комплексная процедура</td><td class="xl-in">Цена вручную</td><td class="xl-in">2 600 ₽</td><td class="xl-ok">+1 160 ₽ (44,6%)</td><td class="xl-ok">773 ₽/ч</td><td class="xl-ok">+880 ₽ ✓</td></tr>
              <tr><td>Премиум-уход (2 ч)</td><td class="xl-in">По марже 35%</td><td>4 200 ₽</td><td class="xl-ok">+1 470 ₽ (35,0%)</td><td class="xl-ok">735 ₽/ч</td><td class="xl-ok">+990 ₽ ✓</td></tr>
              <tr><td>Сложная услуга + выезд</td><td class="xl-in">Цена вручную</td><td class="xl-in">1 900 ₽</td><td class="xl-ok">+180 ₽ (9,5%)</td><td>90 ₽/ч</td><td class="xl-warn">−34 ₽ ⚠</td></tr>
            </tbody></table>`
          : `<table class="preview-table"><thead><tr><th>Позиция (до 150)</th><th>Способ цены</th><th>Итоговая цена</th><th>Себест.</th><th>Чистая прибыль</th><th>Опт −20%</th></tr></thead><tbody>
              <tr><td>${escHtml(cat.product)}</td><td class="xl-in">Цена вручную</td><td class="xl-in">${cat.price.toLocaleString('ru-RU')} ₽</td><td>${Math.round(cat.baseCost * 1.35).toLocaleString('ru-RU')} ₽</td><td class="xl-ok">+${Math.round(cat.price * 0.28).toLocaleString('ru-RU')} ₽ (28%)</td><td class="xl-ok">В плюсе ✓</td></tr>
              <tr><td>Серийная модель №2</td><td class="xl-in">По марже 35%</td><td>${Math.round(cat.price * 1.18).toLocaleString('ru-RU')} ₽</td><td>${Math.round(cat.baseCost * 1.35).toLocaleString('ru-RU')} ₽</td><td class="xl-ok">+${Math.round(cat.price * 1.18 * 0.35).toLocaleString('ru-RU')} ₽ (35%)</td><td class="xl-ok">В плюсе ✓</td></tr>
              <tr><td>Акционная позиция №3</td><td class="xl-in">По наценке 40%</td><td>${Math.round(cat.baseCost * 1.4).toLocaleString('ru-RU')} ₽</td><td>${Math.round(cat.baseCost * 1.25).toLocaleString('ru-RU')} ₽</td><td>+9% маржа</td><td class="xl-warn">Убыток ⚠</td></tr>
            </tbody></table>`
      };

      const kpTab = {
        label: cat.id === 'ecom' ? `${kpNum} Поставка (PDF)` : `${kpNum} КП и Смета (PDF)`,
        html: `<table class="preview-table"><thead><tr><th>Чистая зона печати А4 (клиенту)</th><th>Скрытый блок справа (только вам)</th></tr></thead><tbody>
          <tr><td>Выбор масштаба: <strong>На 1 ${escHtml(cat.unit)} / На партию / На месяц</strong></td><td>Реальная себестоимость и налог по смете</td></tr>
          <tr><td>До 10 позиций из прайса, скидка клиента, реквизиты, без лишних надписей</td><td><strong>Чистая прибыль по КП</strong> и маржа %</td></tr>
          <tr><td>Готовая печать на 1 лист А4 без подписи «Маржа 2.0»</td><td>% покрытия аренды месяца этой сделкой</td></tr>
        </tbody></table>`
      };

      const pfTab = {
        label: `${pfNum} План-Факт (200)`,
        html: `<table class="preview-table"><thead><tr><th>Блок листа</th><th>Что показывает автоматически</th></tr></thead><tbody>
          <tr><td>Верхний дашборд (4 блока)</td><td>Цель · Чистая прибыль (с налоговым щитом УСН 15% и мин. 1%) · Чек · Прогресс-бар</td></tr>
          <tr><td>Журнал на 200 заказов</td><td>Выбираете позицию — статус «Отменён» автоматически обнуляется и исключается из итогов</td></tr>
          <tr><td>Сводка справа</td><td>Статусы заказов и честный ТОП-5 прибыльных позиций месяца</td></tr>
        </tbody></table>`
      };

      return cat.arch === 'standard'
        ? [startTab, settingsTab, rawTab, priceTab, kpTab, pfTab]
        : [startTab, settingsTab, rawTab, recipeTab, priceTab, kpTab, pfTab];
    }

    /* ==================== STATE & SANITIZATION ==================== */
    let state = {
      catId: 'craft', calcMode: 'batch', includeOverhead: false,
      priceMode: 'price', targetPct: 35,
      taxMode: '6', customTaxRate: 6, customTaxBase: 'revenue',
      serviceHours: 1.5, wbLogTo: 85, wbLogBack: 50, wbBuyout: 88,
      extras: JSON.parse(JSON.stringify(CATEGORIES[0].extras)),
      recipe: [], activePreviewTab: 3,
      lastCalc: null, isSharedView: false
    };
    const MAX_FREE_RECIPE = 8;
    let activeModalMode = 'single';
    let lastFocusedEl = null;
    let pdfExtraItems = []; // up to 2 extra user items (row 1 comes live from calculator!)
    let isSliderDragging = false;
    let activePresetKey = '';

    function getCat() { return CATEGORIES.find(c => c.id === state.catId) || CATEGORIES[0]; }
    function getProKey(catId) {
      const c = CATEGORIES.find(x => x.id === (catId || state.catId));
      return (c && c.proKey) || 'craft';
    }
    function storageKeyFor(catId) { return STORAGE_PREFIX + catId; }
    function showMsg(t) {
      $('msg').textContent = t;
      clearTimeout(showMsg._t);
      showMsg._t = setTimeout(() => { $('msg').textContent = ''; }, 4200);
    }

    function sanitizeExtras(arr, fallback) {
      if (!Array.isArray(arr) || !arr.length) return JSON.parse(JSON.stringify(fallback));
      return arr.slice(0, 30).map(item => ({
        on: Boolean(item && item.on),
        name: String(item && item.name || 'Расход').slice(0, 120),
        type: ['unit', 'pct', 'order'].includes(item && item.type) ? item.type : 'unit',
        val: parseNum(item && item.val, 0, 1e9)
      }));
    }
    function sanitizeRecipe(arr, fallback) {
      if (!Array.isArray(arr)) return fallback ? JSON.parse(JSON.stringify(fallback)) : [];
      return arr.slice(0, MAX_FREE_RECIPE).map(item => ({
        name: String(item && item.name || 'Компонент').slice(0, 120),
        unitPrice: parseNum(item && item.unitPrice, 0, 1e9),
        qty: parseNum(item && item.qty, 0, 1e9),
        loss: parseNum(item && item.loss, 0, 95)
      }));
    }

    function renderCats() {
      const el = $('cats');
      el.innerHTML = '';
      CATEGORIES.forEach(c => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v2-cat-pill' + (c.id === state.catId && !activePresetKey ? ' active' : '');
        b.innerHTML = `${CAT_ICONS[c.id] || ''}<span>${escHtml(c.label)}</span>`;
        b.addEventListener('click', () => { activePresetKey = ''; selectCategory(c.id, true, true); });
        el.appendChild(b);
      });
      renderPresetPills();
      renderPricingChips();
    }

    function renderPresetPills() {
      document.querySelectorAll('#quickPresets .preset-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.preset === activePresetKey);
      });
    }

    function applyQuickPreset(presetKey, shouldSave, preserveHeading = false) {
      const pr = QUICK_PRESETS[presetKey];
      if (!pr) return;
      activePresetKey = document.querySelector('.preset-pill[data-preset="' + presetKey + '"]') ? presetKey : '';
      selectCategory(pr.catId, false, false, preserveHeading);
      state.calcMode = pr.mode || state.calcMode;
      state.taxMode = String(pr.tax || state.taxMode);
      if (pr.priceMode) {
        state.priceMode = pr.priceMode;
        if (pr.targetPct !== undefined) state.targetPct = pr.targetPct;
      }
      if (pr.hours) { state.serviceHours = pr.hours; $('serviceHours').value = pr.hours; }
      if (pr.recipe) state.recipe = JSON.parse(JSON.stringify(pr.recipe));
      state.extras = JSON.parse(JSON.stringify(pr.extras));
      $('brandName').value = pr.brand;
      $('productName').value = pr.product;
      $('baseCost').value = pr.baseCost;
      $('price').value = pr.price;
      $('batchQty').value = pr.batchQty;
      $('batchDiscount').value = pr.batchDiscount;
      $('monthQty').value = pr.monthQty;
      $('overheadDivisor').value = pr.monthQty;
      $('fixedMonthly').value = pr.fixedMonthly;
      renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras();
      if (typeof renderPriceModeUI === 'function') renderPriceModeUI();
      if (pr.shotIdx !== undefined && typeof window._m2SelectShot === 'function') window._m2SelectShot(pr.shotIdx);
      calc(shouldSave !== false);
    }

    function renderPricingChips() {
      const box = $('pricingNicheChips');
      box.innerHTML = '';
      const activePro = getProKey(state.catId);
      PRO_CHIPS.forEach(ch => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'niche-chip' + (ch.key === activePro ? ' active' : '');
        chip.textContent = ch.short;
        chip.addEventListener('click', () => { activePresetKey = ''; selectCategory(ch.key, true, true); });
        box.appendChild(chip);
      });

      const cat = getCat();
      const offer = PRO_OFFERS[activePro] || PRO_OFFERS.craft;
      const isRec = cat.arch !== 'standard';

      $('archBadge').textContent = cat.archLabel;
      $('proBadge').textContent = 'PRO · ' + offer.format;
      $('proTitle').textContent = offer.title;
      $('proPrice').textContent = offer.price;

      const bullets = isRec
        ? [
            '<strong>До 150 позиций сырья и прайса:</strong> поменяли цену 1 компонента — пересчитался весь прайс',
            '<strong>Цена от маржи % или наценки %</strong> построчно + учёт потерь/отходов и контроль 100%',
            'Чистое КП в PDF (10 позиций) + План-Факт на 200 заказов',
            '<strong>Excel (.xlsx) без макросов</strong> — работает на ПК и в Google Таблицах'
          ]
        : [
            cat.id === 'ecom'
              ? '<strong>Движок WB / Ozon (до 150 SKU):</strong> % выкупа, обратная логистика, ДРР, ROI и акции −15%'
              : cat.id === 'beauty'
              ? '<strong>Движок услуг (до 150 позиций):</strong> % мастеру, выезд, длительность и прибыль в час (₽/ч)'
              : '<strong>База сырья и прайс до 150 позиций</strong> со светофором маржи и оптом −10/−20/−30%',
            '<strong>Цена вручную, по марже % или по наценке %</strong> для каждого товара в одном прайсе',
            'Чистое КП в PDF (10 позиций) + скрытая прибыль + План-Факт на 200 заказов',
            '<strong>Excel (.xlsx) без макросов</strong> — работает на ПК и в Google Таблицах'
          ];
      $('proBullets').innerHTML = bullets.map(x => `<li>${x}</li>`).join('');
      $('tierSinglePill').textContent = offer.format;
      $('tierSingleBullets').innerHTML = bullets.map(x => `<li>${x}</li>`).join('');
    }

    function renderRecipeUI() {
      const cat = getCat();
      const isRec = cat.arch !== 'standard';
      $('recipeCard').classList.toggle('hidden', !isRec);
      $('baseCost').readOnly = isRec;
      if (!isRec) {
        $('lblBaseCost').textContent = `Сырьё / закупка на 1 ${cat.unit} (₽)`;
        $('baseCostHint').textContent = 'Материалы или оптовая закупка';
        return;
      }
      const isPct = cat.arch === 'recipe_pct';
      $('recipeCardTitle').textContent = isPct
        ? 'Рецептура смеси (% состава + % тех. отхода на 1 кг)'
        : 'Рецептура (Техкарта): ингредиенты в г/мл + % потерь';
      $('recipeCardHint').textContent = isPct
        ? 'Укажите долю каждого компонента в % и отход — себестоимость 1 кг сырья подставится ниже и выгрузится отдельным листом.'
        : 'Укажите цену ингредиентов за 1 кг/л, вес по рецепту и % ужарки/потерь — себестоимость подставится ниже и выгрузится в Excel.';
      const lblP = isPct ? 'Цена (₽/кг)' : 'Цена за 1 кг/л';
      const lblA = isPct ? 'Доля (%)' : 'Расход (г/мл)';
      const lblL = isPct ? 'Отход (%)' : 'Потери (%)';
      $('rhPrice').textContent = lblP;
      $('rhAmount').textContent = lblA;
      $('rhLoss').textContent = lblL;
      $('recipeUnitLabel').textContent = '/ ' + cat.unit;
      $('lblBaseCost').textContent = `Сырьё по рецептуре на 1 ${cat.unit} (₽)`;
      $('baseCostHint').textContent = 'Считается автоматически из рецептуры выше';

      const list = $('recipeList');
      list.innerHTML = '';
      if (state.recipe.length > MAX_FREE_RECIPE) state.recipe = state.recipe.slice(0, MAX_FREE_RECIPE);
      state.recipe.forEach((item, idx) => {
        const up = parseNum(item.unitPrice, 0, 1e9);
        const qt = parseNum(item.qty, 0, isPct ? 100 : 1e9);
        const ls = parseNum(item.loss, 0, 95);
        const row = document.createElement('div');
        row.className = 'recipe-row';
        row.innerHTML = `
          <div class="r-name-wrap">
            <span class="recipe-field-label">Компонент</span>
            <input type="text" class="r-name" value="${escHtml(item.name)}" data-ri="${idx}" data-rk="name" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblP)}</span>
            <input type="number" inputmode="decimal" min="0" step="1" value="${up}" data-ri="${idx}" data-rk="unitPrice" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblA)}</span>
            <input type="number" inputmode="decimal" min="0"${isPct ? ' max="100"' : ''} step="1" value="${qt}" data-ri="${idx}" data-rk="qty" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblL)}</span>
            <input type="number" inputmode="decimal" min="0" max="95" step="0.5" value="${ls}" data-ri="${idx}" data-rk="loss" />
          </div>
          <div class="r-foot-wrap">
            <div class="recipe-sum tnum" id="rsum_${idx}">0 ₽</div>
            <button type="button" class="del-btn" data-rdel="${idx}" title="Удалить компонент">×</button>
          </div>
        `;
        list.appendChild(row);
      });

      const atLimit = state.recipe.length >= MAX_FREE_RECIPE;
      const addBtn = $('addIngredientBtn');
      addBtn.disabled = atLimit;
      addBtn.textContent = atLimit
        ? `Лимит (${MAX_FREE_RECIPE} из ${MAX_FREE_RECIPE})`
        : `+ Добавить компонент (${state.recipe.length}/${MAX_FREE_RECIPE})`;
      $('recipeProNudge').classList.toggle('hidden', !atLimit);

      list.querySelectorAll('input').forEach(el => {
        el.addEventListener('input', e => {
          const i = Number(e.target.dataset.ri), k = e.target.dataset.rk;
          if (!state.recipe[i]) return;
          if (k === 'name') state.recipe[i][k] = e.target.value;
          else if (k === 'loss') state.recipe[i][k] = parseNum(e.target.value, 0, 95);
          else if (k === 'qty' && isPct) state.recipe[i][k] = parseNum(e.target.value, 0, 100);
          else state.recipe[i][k] = parseNum(e.target.value, 0, 1e9);
          calc(true);
        });
      });
      list.querySelectorAll('[data-rdel]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.rdel);
          if (state.recipe.length > 1) { state.recipe.splice(i, 1); renderRecipeUI(); calc(true); }
        });
      });
    }

    function calcRecipeCost() {
      const cat = getCat();
      if (cat.arch === 'standard') return parseNum($('baseCost').value, 0, 1e9);
      const isPct = cat.arch === 'recipe_pct';
      let total = 0, pctSum = 0;
      state.recipe.forEach((item, idx) => {
        const safeLoss = Math.min(95, Math.max(0, Number(item.loss) || 0));
        const denom = 1 - safeLoss / 100;
        const sum = isPct
          ? ((item.qty / 100) / denom) * item.unitPrice
          : ((item.qty / 1000) / denom) * item.unitPrice;
        if (isPct) pctSum += item.qty;
        total += sum;
        const el = $('rsum_' + idx);
        if (el) el.textContent = sum.toFixed(1).replace('.', ',') + ' ₽';
      });
      $('recipeTotalText').textContent = Math.round(total).toLocaleString('ru-RU') + ' ₽';
      $('recipeStatusPill').textContent = 'Итого сырья: ' + Math.round(total).toLocaleString('ru-RU') + ' ₽';
      const pctWarn = $('pctWarnPill');
      if (isPct) {
        pctWarn.classList.remove('hidden');
        const ok = Math.abs(pctSum - 100) < 0.05;
        pctWarn.textContent = ok ? 'Сумма состава: 100% (OK)' : `Сумма состава: ${pctSum.toFixed(1)}% (нужно 100%)`;
        pctWarn.className = ok ? 'pill' : 'pill pill-warn';
      } else {
        pctWarn.classList.add('hidden');
      }
      $('baseCost').value = Math.round(total * 100) / 100;
      return total;
    }

    function renderPriceModeUI() {
      const cat = getCat();
      const pm = state.priceMode;
      document.querySelectorAll('.price-seg-btn').forEach(b => b.classList.toggle('active', b.dataset.pmode === pm));
      document.querySelectorAll('.c-seg-btn').forEach(b => b.classList.toggle('active', b.dataset.pmode === pm));
      $('wrapManualPrice').classList.toggle('hidden', pm !== 'price');
      $('wrapTargetPct').classList.toggle('hidden', pm === 'price');
      $('lblPrice').textContent = `Цена для клиента (₽ / ${cat.unit})`;
      if (pm === 'margin') {
        $('lblTargetPct').textContent = 'Целевая чистая маржа (%)';
        $('targetPctHint').textContent = 'Сколько % от выручки останется чистыми после налогов и комиссий';
        $('vasyaTip').classList.remove('hidden');
        $('vasyaTipToggle').setAttribute('aria-expanded', 'true');
      } else if (pm === 'markup') {
        $('lblTargetPct').textContent = 'Наценка на прямые расходы (%)';
        $('targetPctHint').textContent = 'Сколько % накрутить сверху на прямую себестоимость';
        $('vasyaTip').classList.remove('hidden');
        $('vasyaTipToggle').setAttribute('aria-expanded', 'true');
      }
      $('targetPct').value = state.targetPct;
    }

    function renderModeUI() {
      const cat = getCat();
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === state.calcMode));
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      $('fieldBatchQty').classList.toggle('hidden', !isBatch);
      $('fieldBatchDiscount').classList.toggle('hidden', !isBatch);
      $('fieldMonthQty').classList.toggle('hidden', !isMonth);
      $('fieldServiceHours').classList.toggle('hidden', cat.id !== 'beauty');
      $('wbLogisticsBox').classList.toggle('hidden', cat.id !== 'ecom');
      $('pdfBtnLabel').textContent = cat.id === 'ecom' ? 'Отчёт SKU (PDF)' : 'Смета PDF (А4)';
      $('lblBatchQty').textContent = cat.id === 'ecom' ? `Количество в поставке (${cat.unit})` : `Количество в партии (${cat.unit})`;
      $('lblMonthQty').textContent = `План продаж в месяц (${cat.unit})`;

      const overheadOn = isMonth || state.includeOverhead;
      $('includeOverhead').checked = overheadOn;
      $('includeOverhead').disabled = isMonth;
      $('overheadBox').classList.toggle('active', overheadOn);
      $('overheadFields').classList.toggle('hidden', !overheadOn);
      $('fieldOverheadDivisor').classList.toggle('hidden', isMonth);
      $('overheadTitle').textContent = isMonth
        ? 'Постоянные расходы бизнеса в месяц (аренда, реклама, оклады)'
        : 'Учесть в себестоимости долю аренды и рекламы (постоянные расходы)';
      $('overheadBadge').textContent = isMonth ? 'Включено в план' : (overheadOn ? 'Учитывается' : 'Не мешает смете');

      if (isUnit) {
        $('modeHint').textContent = `Чистый расчёт себестоимости и маржи 1 ${cat.unit} (разовые расходы на партию здесь не списываются на 1 ед.).`;
        $('extraModePill').textContent = `На 1 ${cat.unit}`; $('extraColHead').textContent = `На 1 ${cat.unit}`;
        $('summaryTitle').textContent = `Итоги: 1 ${cat.unit}`;
        $('lblProfit').textContent = `Чистая прибыль с 1 ${cat.unit}`;
        $('lblCost').textContent = overheadOn ? `Полная себест. 1 ${cat.unit}` : `Прямая себест. 1 ${cat.unit}`;
        $('lblRevenue').textContent = `Цена продажи 1 ${cat.unit}`;
        $('lblUnitCost').textContent = 'Сырьё + допрасходы'; $('lblTax').textContent = `Налог с 1 ${cat.unit}`;
      } else if (isBatch) {
        const bq = parseNum($('batchQty').value, 1, 1e9);
        const bd = parseNum($('batchDiscount').value, 0, 90);
        $('modeHint').textContent = 'Расчёт партии или заказа — видны только нужные поля для сметы клиенту.';
        $('extraModePill').textContent = `Партия: ${bq} ${cat.unit}`; $('extraColHead').textContent = 'На партию';
        $('summaryTitle').textContent = bd > 0 ? `${bq} ${cat.unit} · скидка ${bd}%` : `Смета: ${bq} ${cat.unit}`;
        $('lblProfit').textContent = `Чистая прибыль (${bq} ${cat.unit})`;
        $('lblCost').textContent = overheadOn ? 'Полная себест. партии' : 'Расходы на партию';
        $('lblRevenue').textContent = bd > 0 ? `Сумма (со скидкой ${bd}%)` : 'Сумма сметы (клиенту)';
        $('lblUnitCost').textContent = `Себестоимость 1 ${cat.unit}`; $('lblTax').textContent = 'Налог по партии';
      } else {
        const mq = parseNum($('monthQty').value, 1, 1e9);
        const fm = parseNum($('fixedMonthly').value, 0, 1e10);
        $('modeHint').textContent = 'План на месяц: объём продаж, аренда, реклама и честная точка окупаемости.';
        $('extraModePill').textContent = `План: ${mq} ${cat.unit}/мес`; $('extraColHead').textContent = 'В месяц';
        $('summaryTitle').textContent = fm > 0 ? `${mq} ${cat.unit}/мес · аренда ${fmt(fm)}` : `План: ${mq} ${cat.unit}/мес`;
        $('lblProfit').textContent = 'Чистая прибыль в месяц';
        $('lblCost').textContent = 'Все расходы в месяц';
        $('lblRevenue').textContent = 'Выручка в месяц';
        $('lblUnitCost').textContent = `Полная себест. 1 ${cat.unit}`; $('lblTax').textContent = 'Налог в месяц';
      }
      renderPriceModeUI();
    }

    function renderExtras() {
      const cat = getCat(), list = $('extraList');
      list.innerHTML = '';
      state.extras.forEach((ex, i) => {
        const safeVal = parseNum(ex.val, 0, 1e9);
        const row = document.createElement('div');
        row.className = 'extra-item' + (ex.on ? '' : ' off');
        row.id = 'exrow_' + i;
        row.innerHTML = `
          <input type="checkbox" class="e-chk" ${ex.on ? 'checked' : ''} data-i="${i}" data-k="on" />
          <input type="text" class="e-name" value="${escHtml(ex.name)}" data-i="${i}" data-k="name" />
          <select class="e-type" data-i="${i}" data-k="type">
            <option value="unit" ${ex.type === 'unit' ? 'selected' : ''}>₽ на 1 ${escHtml(cat.unit)}</option>
            <option value="pct" ${ex.type === 'pct' ? 'selected' : ''}>% от цены</option>
            <option value="order" ${ex.type === 'order' ? 'selected' : ''}>₽ на заказ / разово</option>
          </select>
          <input type="number" class="e-val" inputmode="decimal" min="0" step="0.1" value="${safeVal}" data-i="${i}" data-k="val" />
          <div class="e-sum tnum" id="esum_${i}">0 ₽</div>
        `;
        list.appendChild(row);
      });
      list.querySelectorAll('input, select').forEach(el => {
        el.addEventListener('input', onExtraChange);
        el.addEventListener('change', onExtraChange);
      });
    }

    function onExtraChange(e) {
      const i = Number(e.target.dataset.i), k = e.target.dataset.k;
      if (!state.extras[i]) return;
      if (k === 'on') {
        state.extras[i].on = e.target.checked;
        const row = $('exrow_' + i);
        if (row) row.classList.toggle('off', !e.target.checked);
      } else if (k === 'val') {
        state.extras[i].val = parseNum(e.target.value, 0, 1e9);
      } else {
        state.extras[i][k] = e.target.value;
      }
      calc(true);
    }

    function renderTaxUI() {
      document.querySelectorAll('.tax-btn').forEach(b => b.classList.toggle('active', b.dataset.tax === state.taxMode));
      $('customTaxBox').classList.toggle('show', state.taxMode === 'custom');
      $('customTaxRate').value = state.customTaxRate;
      $('customTaxBase').value = state.customTaxBase;
      const captions = {
        '4': 'НПД 4% — самозанятый (продажи физлицам). Для юрлиц — 6%.',
        '6': 'УСН 6% — ИП/ООО с выручки (или НПД 6% для работы с юрлицами).',
        '15': 'УСН 15% — с разницы «Доходы − Расходы» (мин. налог 1% с выручки по итогам периода).',
        'custom': 'Свой % — удобно для УСН + НДС 5% (~10,5% с выручки) или региональной ставки.'
      };
      $('taxCaption').textContent = captions[state.taxMode] || captions['6'];
    }

    function renderPreviewSection(preserveHeading = false) {
      const cat = getCat();
      if (!preserveHeading && $('previewHeading')) $('previewHeading').textContent = `Реальные листы PRO-таблицы в Excel: ${cat.label}`;
      if ($('previewFormatPill')) $('previewFormatPill').textContent = cat.archLabel + ' · до 150 позиций';
      // Auto-select the most relevant real Excel screenshot for the chosen niche!
      const preferredShot = cat.id === 'ecom' ? 3 : (cat.id === 'food' ? 4 : 0);
      if (typeof window._m2SelectShot === 'function') window._m2SelectShot(preferredShot);
    }

    function selectCategory(id, shouldSave, tryRestore, preserveHeading = false) {
      pdfExtraItems = [];
      state.isSharedView = false;
      $('sharedLinkBanner').classList.add('hidden');
      const c = CATEGORIES.find(x => x.id === id) || CATEGORIES[0];
      if (tryRestore && loadFromStorage(c.id, preserveHeading)) return;
      state.catId = c.id;
      state.calcMode = c.defaultMode || 'batch';
      state.priceMode = 'price';
      state.targetPct = c.id === 'pvd' ? 22 : (c.id === 'ecom' ? 25 : 35);
      state.taxMode = String(c.tax);
      state.includeOverhead = false;
      state.serviceHours = 1.5;
      state.wbLogTo = 85; state.wbLogBack = 50; state.wbBuyout = 88;
      state.extras = JSON.parse(JSON.stringify(c.extras));
      state.recipe = c.recipe ? JSON.parse(JSON.stringify(c.recipe)) : [];
      state.activePreviewTab = c.arch === 'standard' ? 3 : 4;
      $('brandName').value = c.brand; $('productName').value = c.product;
      $('baseCost').value = c.baseCost; $('price').value = c.price;
      $('monthQty').value = c.monthQty; $('overheadDivisor').value = c.monthQty;
      $('batchQty').value = c.batchQty; $('batchDiscount').value = c.batchDiscount;
      $('fixedMonthly').value = c.fixedMonthly;
      $('serviceHours').value = state.serviceHours;
      $('wbLogTo').value = state.wbLogTo; $('wbLogBack').value = state.wbLogBack; $('wbBuyout').value = state.wbBuyout;
      renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras(); renderPreviewSection(preserveHeading);
      calc(shouldSave !== false);
    }

    function syncProfitSlider(basePrice, fixedCostPerUnit, pctSumRate, taxOnRevRate, tp, isMonth, margin) {
      const sl = $('profitSlider');
      if (!sl) return;
      const pm = state.priceMode;
      let minV, maxV, stepV, curV, badgeTxt, minTxt, maxTxt;

      if (pm === 'margin') {
        const maxMargRaw = tp.kind === 'prof'
          ? (1 - pctSumRate) * (1 - tp.rate) * 100
          : (1 - pctSumRate - taxOnRevRate) * 100;
        minV = 5;
        maxV = Math.max(15, Math.min(80, Math.floor(maxMargRaw - 2)));
        stepV = 1;
        curV = Math.min(maxV, Math.max(minV, Math.round(state.targetPct)));
        badgeTxt = `${state.targetPct}% → ${fmt(basePrice)}`;
        minTxt = minV + '%';
        maxTxt = maxV + '%';
      } else if (pm === 'markup') {
        minV = 10; maxV = 350; stepV = 5;
        curV = Math.min(maxV, Math.max(minV, Math.round(state.targetPct)));
        badgeTxt = `+${state.targetPct}% → ${fmt(basePrice)}`;
        minTxt = '+10%'; maxTxt = '+350%';
      } else {
        const refCost = Math.max(10, fixedCostPerUnit || 100);
        const rawStep = refCost >= 10000 ? 500 : (refCost >= 1500 ? 50 : (refCost >= 200 ? 10 : 5));
        stepV = rawStep;
        if (!isSliderDragging) {
          minV = Math.max(rawStep, Math.floor((refCost * 0.75) / rawStep) * rawStep);
          const autoMax = Math.ceil((Math.max(basePrice * 1.8, refCost * 3.6)) / rawStep) * rawStep;
          maxV = Math.max(minV + rawStep * 10, autoMax);
        } else {
          minV = Number(sl.min) || rawStep;
          maxV = Number(sl.max) || Math.max(basePrice * 2, 1000);
        }
        curV = Math.min(maxV, Math.max(minV, basePrice));
        badgeTxt = fmt(basePrice);
        minTxt = fmt(minV);
        maxTxt = fmt(maxV);
      }

      if (!isSliderDragging || pm !== 'price') {
        sl.min = String(minV);
        sl.max = String(maxV);
        sl.step = String(stepV);
      }
      if (!isSliderDragging) sl.value = String(curV);
      const pct = maxV > minV ? Math.min(100, Math.max(0, ((Number(sl.value) - minV) / (maxV - minV)) * 100)) : 50;
      sl.style.setProperty('--slider-pct', pct.toFixed(1) + '%');
      $('sliderValBadge').textContent = badgeTxt;
      $('sliderMinLbl').textContent = minTxt;
      $('sliderMaxLbl').textContent = maxTxt;
    }

    /* ==================== CORE CALCULATION ENGINE (3 PRICING MODES + HONEST MATH) ==================== */
    function getTaxParams() {
      const customRate = parseNum(state.customTaxRate, 0, 100) / 100;
      if (state.taxMode === '4') return { kind: 'rev', rate: 0.04 };
      if (state.taxMode === '6') return { kind: 'rev', rate: 0.06 };
      if (state.taxMode === '15') return { kind: 'prof', rate: 0.15, minRev: 0.01 };
      return state.customTaxBase === 'profit'
        ? { kind: 'prof', rate: customRate, minRev: 0 }
        : { kind: 'rev', rate: customRate };
    }

    function computeTax(rev, cost) {
      const tp = getTaxParams();
      if (tp.kind === 'rev') return rev * tp.rate;
      const regular = Math.max(0, rev - cost) * tp.rate;
      // In monthly mode for УСН 15%, apply 1% minimum tax (НК РФ ст. 346.18 п. 6)
      if (tp.minRev && state.calcMode === 'month') return Math.max(rev * tp.minRev, regular);
      return regular;
    }

    function calc(shouldSave) {
      renderModeUI();
      const cat = getCat();
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      const baseCost = calcRecipeCost();
      const batchQty = parseNum($('batchQty').value, 1, 1e9);
      const batchDiscount = parseNum($('batchDiscount').value, 0, 90);
      const monthQty = parseNum($('monthQty').value, 1, 1e9);
      const fixedMonthly = parseNum($('fixedMonthly').value, 0, 1e10);
      const overheadDivisor = isMonth ? monthQty : parseNum($('overheadDivisor').value, 1, 1e9);
      const overheadOn = isMonth || state.includeOverhead;
      const scaleQty = isUnit ? 1 : (isBatch ? batchQty : monthQty);
      const discFactor = isBatch ? Math.max(0.05, 1 - batchDiscount / 100) : 1;

      // 0. Niche live logistics buyout calculation for WB / Ozon
      if (cat.id === 'ecom' && state.extras[0]) {
        const lTo = parseNum($('wbLogTo').value, 0, 1e6);
        const lBack = parseNum($('wbLogBack').value, 0, 1e6);
        const buyPct = Math.max(5, Math.min(100, parseNum($('wbBuyout').value, 5, 100)));
        state.wbLogTo = lTo; state.wbLogBack = lBack; state.wbBuyout = buyPct;
        const pBuy = buyPct / 100;
        const realLog = Math.round(lTo / pBuy + ((1 - pBuy) / pBuy) * lBack);
        state.extras[0].val = realLog;
        const logInp = document.querySelector('#exrow_0 .e-val');
        if (logInp && document.activeElement !== logInp) logInp.value = realLog;
        $('wbLogNote').innerHTML = `При выкупе ${buyPct}% реальная логистика на 1 выкупленный заказ: <b>${fmt(realLog)}</b> (вместо ${fmt(lTo)})`;
      }

      // 1. Collect non-percentage fixed costs & percentage expense rates FIRST (no circularity!)
      let nonPctVarPerUnit = baseCost;
      let pctSumRate = 0;
      let orderFixedTotal = 0;

      state.extras.forEach(ex => {
        if (!ex.on) return;
        if (ex.type === 'unit') nonPctVarPerUnit += ex.val;
        else if (ex.type === 'pct') pctSumRate += ex.val / 100;
        else if (ex.type === 'order' && !isUnit) orderFixedTotal += ex.val;
      });

      const overheadPerUnit = overheadOn ? (fixedMonthly / overheadDivisor) : 0;
      const overheadForScale = overheadOn ? (isMonth ? fixedMonthly : overheadPerUnit * scaleQty) : 0;
      const fixedPlusNonPct = nonPctVarPerUnit * scaleQty + orderFixedTotal + overheadForScale;
      const fixedCostPerUnit = fixedPlusNonPct / scaleQty;

      // 2. Solve active selling price according to 3-mode Pricing (with exact 1% min-tax handling for УСН 15% month!)
      const tp = getTaxParams();
      const taxOnRevRate = tp.kind === 'rev' ? tp.rate : 0;
      let basePrice = parseNum($('price').value, 0, 1e9);
      let effPrice = Math.round((isBatch ? basePrice * discFactor : basePrice) * 100) / 100;
      let priceInvalidMsg = '';
      const roundPrice = v => cat.id === 'pvd' ? Math.round(v * 100) / 100 : Math.round(v);

      if (state.priceMode === 'margin') {
        const m = parseNum(state.targetPct, 0, 99.9) / 100;
        const usesMinTax = Boolean(isMonth && tp.minRev && tp.rate > 0 && m < ((1 - tp.rate) * tp.minRev / tp.rate));
        let denom;
        let maxMarg;
        if (usesMinTax) {
          denom = 1 - pctSumRate - tp.minRev - m;
          maxMarg = Math.max(0, (1 - pctSumRate - tp.minRev) * 100);
        } else if (tp.kind === 'prof') {
          denom = 1 - pctSumRate - (tp.rate < 1 ? m / (1 - tp.rate) : 1);
          maxMarg = Math.max(0, (1 - pctSumRate) * (1 - tp.rate) * 100);
        } else {
          denom = 1 - pctSumRate - taxOnRevRate - m;
          maxMarg = Math.max(0, (1 - pctSumRate - taxOnRevRate) * 100);
        }
        if (denom <= 0.001) {
          priceInvalidMsg = `Макс. маржа с учётом налогов и комиссий: ${Math.max(0, maxMarg - 0.5).toFixed(1)}%`;
          effPrice = 0; basePrice = 0;
        } else {
          effPrice = roundPrice(fixedCostPerUnit / denom);
          basePrice = roundPrice(effPrice / discFactor);
          $('price').value = basePrice;
        }
      } else if (state.priceMode === 'markup') {
        const k = parseNum(state.targetPct, 0, 5000) / 100;
        effPrice = roundPrice(fixedCostPerUnit * (1 + k));
        basePrice = roundPrice(effPrice / discFactor);
        $('price').value = basePrice;
      }

      // 3. Update per-row extra amounts
      state.extras.forEach((ex, i) => {
        const rowEl = $('exrow_' + i);
        const sumEl = $('esum_' + i);
        if (ex.type === 'order' && isUnit) {
          if (rowEl) rowEl.classList.add('order-skipped');
          if (sumEl) sumEl.innerHTML = '0 ₽<small>учтётся в партии</small>';
          return;
        }
        if (rowEl) rowEl.classList.remove('order-skipped');
        let rowScaleSum = 0;
        if (ex.type === 'unit') rowScaleSum = ex.val * scaleQty;
        else if (ex.type === 'pct') rowScaleSum = effPrice * (ex.val / 100) * scaleQty;
        else rowScaleSum = ex.val;
        if (sumEl) {
          sumEl.innerHTML = fmt(ex.on ? rowScaleSum : 0) + (ex.type === 'order' && isMonth ? '<small>разово в месяц</small>' : '');
        }
      });

      $('overheadSummary').innerHTML = isMonth
        ? `Постоянные расходы в месяц: <strong>${fmt(fixedMonthly)}</strong> (это <strong>${fmt(overheadPerUnit)}</strong> на 1 ${escHtml(cat.unit)} при плане ${monthQty})`
        : `В себестоимость добавится: <strong>${fmt(overheadPerUnit)}</strong> на 1 ${escHtml(cat.unit)}${isBatch ? ` (итого <strong>${fmt(overheadForScale)}</strong> на партию)` : ''}`;

      // 4. Compute financials
      const scaleRevenue = effPrice * scaleQty;
      const pctCostTotal = scaleRevenue * pctSumRate;
      const scaleCost = fixedPlusNonPct + pctCostTotal;
      const unitCost = scaleCost / scaleQty;
      const tax = computeTax(scaleRevenue, scaleCost);
      const profit = scaleRevenue - scaleCost - tax;
      const profitPerUnit = profit / scaleQty;
      const margin = scaleRevenue > 0 ? (profit / scaleRevenue) * 100 : 0;
      const markup = scaleCost > 0 ? ((scaleRevenue - scaleCost) / scaleCost) * 100 : 0;

      // Update live price preview badge + Markup Trap warning
      const prevBox = $('priceCalcPreview');
      const hasCents = Math.abs(effPrice - Math.round(effPrice)) > 0.001;
      if (priceInvalidMsg) {
        prevBox.classList.add('invalid');
        $('pricePreviewLabel').textContent = priceInvalidMsg;
        $('pricePreviewVal').textContent = 'Снизьте %';
      } else {
        prevBox.classList.remove('invalid');
        const pDisp = (cat.id === 'pvd' || hasCents) ? fmtDec(effPrice) : fmt(effPrice);
        if (state.priceMode === 'margin') {
          $('pricePreviewLabel').textContent = isBatch && batchDiscount > 0
            ? `Цена в смете (розн. ${fmt(basePrice)}):`
            : `Нужная цена продажи (на 1 ${cat.unit}):`;
          $('pricePreviewVal').textContent = pDisp;
        } else if (state.priceMode === 'markup') {
          $('pricePreviewLabel').textContent = `Цена (${pDisp}) · честная маржа:`;
          $('pricePreviewVal').textContent = margin.toFixed(1) + '%';
        } else {
          $('pricePreviewLabel').textContent = isBatch && batchDiscount > 0
            ? `Цена в смете (со скидкой ${batchDiscount}%):`
            : `Выручка за 1 ${cat.unit}:`;
          $('pricePreviewVal').textContent = pDisp;
        }
      }
      $('markupTrapHint').classList.toggle('hidden', !(state.priceMode === 'markup' && profit < 0 && effPrice > 0));

      // 5. Update KPIs with smooth animated counters + pulse
      animateNumber($('kpiProfit'), profit, fmt);
      animateNumber($('kpiScaleCost'), scaleCost, fmt);
      animateNumber($('kpiRevenue'), scaleRevenue, fmt);
      animateNumber($('kpiMargin'), margin, v => v.toFixed(1) + '%');
      $('kpiUnitCost').textContent = cat.id === 'pvd' ? fmtDec(unitCost) : fmt(unitCost);
      $('kpiTax').textContent = fmt(tax);
      $('kpiMarkup').textContent = markup.toFixed(1) + '%';

      const pBox = $('kpiProfitBox');
      pBox.classList.toggle('neg', profit < 0);
      pulseEl(pBox, 'kpi-pulse');
      $('profitStatusChip').textContent = profit < 0 ? 'Убыток!' : (margin >= 25 ? 'Здоровая маржа' : (margin >= 12 ? 'Средняя маржа' : 'Низкая маржа'));
      if ($('v2ProductChip')) $('v2ProductChip').textContent = $('productName').value || cat.product;
      if ($('v2QtyUnit')) $('v2QtyUnit').textContent = cat.unit;
      if ($('openDetailsFromCost')) {
        const activeExtras = state.extras.filter(x => x.on).length;
        $('openDetailsFromCost').textContent = cat.arch !== 'standard'
          ? `Рецептура (${state.recipe.length}) и статьи ▾`
          : (cat.id === 'ecom' ? `Выкуп ${state.wbBuyout}% · Статьи ▾` : (cat.id === 'beauty' ? `${state.serviceHours} ч · Статьи ▾` : `Статьи (${activeExtras}) и скидка ▾`));
      }
      syncProfitSlider(basePrice, fixedCostPerUnit, pctSumRate, taxOnRevRate, tp, isMonth, margin);

      // Mobile sticky bar sync
      const mobBar = $('mobKpiBar');
      if (mobBar) {
        mobBar.classList.toggle('neg', profit < 0);
        $('mobProfitVal').textContent = fmt(profit);
        $('mobMarginChip').textContent = (profit < 0 ? 'Убыток ' : 'Маржа ') + margin.toFixed(1) + '%';
        pulseEl(mobBar, 'mob-pulse');
      }

      // 6. Honest 4-Segment Price Structure Bar (Сырьё + Расходы/Комиссии + Налог + Прибыль/Убыток)
      const scaleRaw = baseCost * scaleQty;
      const scaleOther = Math.max(0, scaleCost - scaleRaw);
      if (scaleRevenue > 0) {
        const rawPct = (scaleRaw / scaleRevenue) * 100;
        const otherPct = (scaleOther / scaleRevenue) * 100;
        const rawTaxPct = (tax / scaleRevenue) * 100;
        if (profit >= 0) {
          const wRaw = Math.min(100, Math.max(0, rawPct));
          const wOther = Math.min(100 - wRaw, Math.max(0, otherPct));
          const wTax = Math.min(100 - wRaw - wOther, Math.max(0, rawTaxPct));
          const wProf = Math.max(0, 100 - wRaw - wOther - wTax);
          if ($('barRaw')) $('barRaw').style.width = wRaw.toFixed(1) + '%';
          $('barCost').style.width = wOther.toFixed(1) + '%';
          $('barTax').style.width = wTax.toFixed(1) + '%';
          $('barProf').style.width = wProf.toFixed(1) + '%';
          $('barLoss').classList.add('hidden');
          $('barLoss').style.width = '0%';
          $('dotProf').className = 'ins-dot seg-prof';
          $('lblProfPct').textContent = 'Прибыль';
          $('legendProfWrap').classList.remove('loss-text');
          if ($('pctRaw')) $('pctRaw').textContent = rawPct.toFixed(0) + '%';
          $('pctCost').textContent = otherPct.toFixed(0) + '%';
          $('pctTax').textContent = rawTaxPct.toFixed(0) + '%';
          $('pctProf').textContent = margin.toFixed(0) + '%';
        } else {
          const totalOut = scaleRaw + scaleOther + tax;
          const wRaw = totalOut > 0 ? (scaleRaw / totalOut) * 84 : 42;
          const wOther = totalOut > 0 ? (scaleOther / totalOut) * 84 : 42;
          const wTax = totalOut > 0 ? (tax / totalOut) * 84 : 0;
          if ($('barRaw')) $('barRaw').style.width = wRaw.toFixed(1) + '%';
          $('barCost').style.width = wOther.toFixed(1) + '%';
          $('barTax').style.width = wTax.toFixed(1) + '%';
          $('barProf').style.width = '0%';
          $('barLoss').classList.remove('hidden');
          $('barLoss').style.width = '16%';
          $('dotProf').className = 'ins-dot seg-loss';
          $('lblProfPct').textContent = 'Убыток';
          $('legendProfWrap').classList.add('loss-text');
          if ($('pctRaw')) $('pctRaw').textContent = rawPct.toFixed(0) + '%';
          $('pctCost').textContent = otherPct.toFixed(0) + '%';
          $('pctTax').textContent = rawTaxPct.toFixed(0) + '%';
          $('pctProf').textContent = margin.toFixed(0) + '%';
        }
      } else {
        if ($('barRaw')) $('barRaw').style.width = '0%';
        $('barCost').style.width = '0%'; $('barTax').style.width = '0%'; $('barProf').style.width = '0%';
        $('barLoss').classList.add('hidden');
        if ($('pctRaw')) $('pctRaw').textContent = '0%';
        $('pctCost').textContent = '0%'; $('pctTax').textContent = '0%'; $('pctProf').textContent = '0%';
      }

      // 6b. Interactive Monthly Sales Goal Planner (exact RF НПД / УСН 6% / УСН 15% + 1% min-tax math!)
      const goalEl = $('goalNetInput');
      if (goalEl) {
        const goalNet = parseNum(goalEl.value, 0, 1e9);
        const unitPreTax = effPrice * (1 - pctSumRate) - nonPctVarPerUnit;
        const fixedPoolMonth = fixedMonthly + (isMonth ? orderFixedTotal : 0);
        let goalUnits = 0;
        let rentUnits = 0;
        if (tp.kind === 'prof') {
          const minRate = tp.minRev || 0;
          const unitBep = unitPreTax - effPrice * minRate;
          if (unitPreTax > 0 && (minRate === 0 || unitBep > 0)) {
            const qNorm = Math.ceil((fixedPoolMonth + goalNet / (1 - tp.rate)) / unitPreTax);
            const qMin = minRate > 0 ? Math.ceil((fixedPoolMonth + goalNet) / unitBep) : 0;
            goalUnits = Math.max(qNorm, qMin);
          }
          if (fixedPoolMonth > 0 && unitBep > 0) rentUnits = Math.ceil(fixedPoolMonth / unitBep);
        } else {
          const unitContrib = unitPreTax - effPrice * tp.rate;
          if (unitContrib > 0) {
            goalUnits = Math.ceil((fixedPoolMonth + goalNet) / unitContrib);
            if (fixedPoolMonth > 0) rentUnits = Math.ceil(fixedPoolMonth / unitContrib);
          }
        }
        const pillEl = $('goalUnitsPill');
        const rentEl = $('goalRentNote');
        const unitEl = $('goalUnitProfitNote');
        if (goalUnits > 0) {
          pillEl.classList.remove('neg');
          pillEl.textContent = goalUnits.toLocaleString('ru-RU') + ' ' + cat.unit + '/мес';
        } else {
          pillEl.classList.add('neg');
          pillEl.textContent = '⚠️ В минусе';
        }
        if (fixedPoolMonth > 0 && rentUnits > 0) {
          rentEl.innerHTML = `Окупить аренду (${fmt(fixedPoolMonth)}): <b>${rentUnits.toLocaleString('ru-RU')} ${cat.unit}/мес</b>`;
        } else if (goalUnits <= 0) {
          rentEl.textContent = 'Поднимите цену или снизьте расходы';
        } else {
          rentEl.textContent = 'Без постоянной аренды (0 ₽/мес)';
        }
        const upText = cat.id === 'pvd' ? fmtDec(profitPerUnit) : fmt(profitPerUnit);
        unitEl.innerHTML = `С 1 ${cat.unit}: <b>${profitPerUnit >= 0 ? '+' : ''}${upText}</b>`;
      }

      // 7. Honest Breakeven (includes 1% min-tax for УСН 15% month + niche KPIs: ROI / ₽/час / 1 тонна!)
      const effZeroTax = (isMonth && tp.minRev) ? tp.minRev : taxOnRevRate;
      if (overheadOn && fixedMonthly > 0) {
        const contribPerUnit = effPrice * (1 - pctSumRate - effZeroTax) - nonPctVarPerUnit;
        const fixedPool = fixedMonthly + (isMonth ? orderFixedTotal : 0);
        const bep = contribPerUnit > 0 ? Math.ceil(fixedPool / contribPerUnit) : 0;
        $('lblBottomMetric').textContent = 'Продаж в месяц для выхода в ноль:';
        $('kpiBottomMetric').textContent = contribPerUnit > 0 ? bep.toLocaleString('ru-RU') + ' ' + cat.unit : 'Цена ниже себестоимости';
      } else if (cat.id === 'beauty') {
        const hrs = Math.max(0.25, parseNum($('serviceHours').value, 0.25, 100));
        state.serviceHours = hrs;
        $('lblBottomMetric').textContent = `Чистая прибыль в час (${hrs} ч / усл.):`;
        $('kpiBottomMetric').textContent = fmt(profitPerUnit / hrs) + '/ч';
      } else if (cat.id === 'ecom' && baseCost > 0) {
        const roi = (profitPerUnit / baseCost) * 100;
        $('lblBottomMetric').textContent = 'ROI на вложения в закупку товара:';
        $('kpiBottomMetric').textContent = roi.toFixed(0) + '%';
      } else if (cat.id === 'pvd' && isUnit) {
        $('lblBottomMetric').textContent = 'Чистая прибыль с 1 тонны (1 000 кг):';
        $('kpiBottomMetric').textContent = fmt(profit * 1000);
      } else if (isBatch) {
        $('lblBottomMetric').textContent = `Чистая прибыль с 1 ${cat.unit} в партии:`;
        $('kpiBottomMetric').textContent = fmt(profitPerUnit);
      } else {
        $('lblBottomMetric').textContent = 'Чистая прибыль с 10 таких продаж:';
        $('kpiBottomMetric').textContent = fmt(profit * 10);
      }

      // 8. Quick Price Check & Stress-Test (red loss emphasis + quiet PRO bridge!)
      const denomUnit = 1 - pctSumRate - effZeroTax;
      const minEffUnitPrice = denomUnit > 0 ? fixedCostPerUnit / denomUnit : 0;
      const revDisc10 = scaleRevenue * 0.9;
      const costDisc10 = fixedPlusNonPct + revDisc10 * pctSumRate;
      const profDisc10 = revDisc10 - costDisc10 - computeTax(revDisc10, costDisc10);
      const costRawUp10 = scaleCost + baseCost * 0.1 * scaleQty;
      const profRawUp10 = scaleRevenue - costRawUp10 - computeTax(scaleRevenue, costRawUp10);

      $('hooks').innerHTML = effPrice > 0 && denomUnit > 0 ? `
        <strong>Быстрая проверка вашей цены</strong>
        <p>• Красная цена (ноль): <b>${(cat.id === 'pvd' || hasCents) ? fmtDec(minEffUnitPrice) : fmt(minEffUnitPrice)}</b> за 1 ${escHtml(cat.unit)}.</p>
        <p>• Сырьё +10%: <b class="${profRawUp10 < 0 ? 'loss-text' : ''}">${fmt(profRawUp10)}</b> · Доп. скидка −10%: <b class="${profDisc10 < 0 ? 'loss-text' : ''}">${fmt(profDisc10)}</b>.</p>
        <p class="hooks-pro"><button type="button" class="link-btn" id="hooksProLink">В PRO эта проверка работает сразу на весь прайс (до 150 товаров) →</button></p>
      ` : '';
      const hLink = $('hooksProLink');
      if (hLink) hLink.addEventListener('click', () => { $('pro-preview').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }); });

      state.lastCalc = {
        cat, baseCost, basePrice, effPrice, scaleQty, scaleRevenue, scaleCost, tax, profit, margin, markup,
        batchQty, batchDiscount, monthQty, fixedMonthly, overheadDivisor, overheadOn, nonPctVarPerUnit, pctSumRate, orderFixedTotal, fixedPlusNonPct, effZeroTax
      };

      if (shouldSave && !state.isSharedView) saveToStorage(false);
    }

    /* ==================== PREMIUM 3/4-TAB FREE EXCEL EXPORT (AUDIT-CLEAN) ==================== */
    function exportStyledExcel() {
      if (typeof window.m2Track === 'function') window.m2Track('download_excel');
      if (!state.lastCalc) calc(false);
      const c = state.lastCalc;
      const cat = c.cat;
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      const hasRecipe = cat.arch !== 'standard' && state.recipe.length > 0;
      const isPctRec = cat.arch === 'recipe_pct';

      // Unified exact unit price (same to the kopeck across Site, PDF, and Free Excel!)
      const kpUnitPrice = Math.round(c.effPrice * 100) / 100;
      const kpHasCents = Math.abs(kpUnitPrice - Math.round(kpUnitPrice)) > 0.001;
      const scaleQty = c.scaleQty;
      const scaleRevenue = Math.round(scaleQty * kpUnitPrice * 100) / 100;
      const baseCost = Math.round(c.baseCost * 100) / 100;

      const brand = safeExcelText(($('brandName').value || cat.brand).trim());
      const product = safeExcelText(($('productName').value || cat.product).trim());
      const modeName = isUnit ? ('На 1 ' + cat.unit) : (isBatch ? `Партия (${c.batchQty} ${cat.unit}${c.batchDiscount > 0 ? ', скидка ' + c.batchDiscount + '%' : ''})` : `План на месяц (${c.monthQty} ${cat.unit})`);
      const pricingModeLabel = state.priceMode === 'margin'
        ? `По целевой марже (${state.targetPct}%)`
        : (state.priceMode === 'markup' ? `По наценке (${state.targetPct}%)` : 'Цена вручную');

      const tp = getTaxParams();
      const taxOnRevRate = tp.kind === 'rev' ? tp.rate : 0;

      function makeTaxExpr(revRef, costRef) {
        if (state.taxMode === '4') return `${revRef}*0.04`;
        if (state.taxMode === '6') return `${revRef}*0.06`;
        if (state.taxMode === '15') return isMonth ? `MAX(${revRef}*0.01,MAX(0,${revRef}-${costRef})*0.15)` : `MAX(0,${revRef}-${costRef})*0.15`;
        return state.customTaxBase === 'profit'
          ? `MAX(0,${revRef}-${costRef})*${tp.rate.toFixed(4)}`
          : `${revRef}*${tp.rate.toFixed(4)}`;
      }
      function taxLabelText() {
        if (state.taxMode === '4') return 'Налог (НПД 4%)';
        if (state.taxMode === '6') return 'Налог (УСН 6%)';
        if (state.taxMode === '15') return isMonth ? 'Налог (УСН 15%, мин. 1%)' : 'Налог (УСН 15% с прибыли)';
        return `Налог (${state.customTaxRate}% ${state.customTaxBase === 'profit' ? 'с прибыли' : 'с выручки'})`;
      }

      const sheets = [];
      const definedNames = [];

      // Optional Tab: Ваша рецептура (neutral gray total — NOT mint profit color!)
      let recTotalRow = 0;
      let recSheetXml = '';
      if (hasRecipe) {
        const sr = StyledXlsx.createSheetBuilder();
        sr.setHeight(1, 34); sr.setHeight(2, 36); sr.setHeight(3, 10); sr.setHeight(4, 28);
        sr.put(1, 1, 1, 'str', '  МАРЖА 2.0 (LITE) — ВАША РЕЦЕПТУРА: ' + product.toUpperCase(), null, [1, 5]);
        sr.put(2, 1, 2, 'str', '  Меняйте жёлтые ячейки прямо в Excel — себестоимость на первом листе «Расчёт и Сценарии» пересчитается автоматически!', null, [2, 5]);
        sr.put(4, 1, 4, 'str', 'Компонент / ингредиент');
        sr.put(4, 2, 4, 'str', isPctRec ? 'Цена (₽/кг)' : 'Цена за 1 кг/л (₽)');
        sr.put(4, 3, 4, 'str', isPctRec ? 'Доля (%)' : 'Расход (г/мл)');
        sr.put(4, 4, 4, 'str', isPctRec ? 'Отход (%)' : 'Потери (%)');
        sr.put(4, 5, 5, 'str', 'Стоимость на 1 ' + cat.unit);

        let recSum = 0, pctSum = 0;
        state.recipe.forEach((it, idx) => {
          const r = 5 + idx;
          sr.setHeight(r, 25);
          const safeLoss = Math.min(95, Math.max(0, Number(it.loss) || 0));
          const cVal = isPctRec
            ? Math.round((it.qty / 100) / (1 - safeLoss / 100) * it.unitPrice * 100) / 100
            : Math.round((it.qty / 1000) / (1 - safeLoss / 100) * it.unitPrice * 100) / 100;
          recSum += cVal; pctSum += it.qty;
          const fStr = isPctRec ? `IFERROR(C${r}/(1-D${r})*B${r},0)` : `IFERROR((C${r}/1000)/(1-D${r})*B${r},0)`;
          sr.put(r, 1, 9, 'str', safeExcelText(it.name));
          sr.put(r, 2, 10, 'num', it.unitPrice);
          sr.put(r, 3, isPctRec ? 12 : 11, 'num', isPctRec ? (it.qty / 100) : it.qty);
          sr.put(r, 4, 12, 'num', safeLoss / 100);
          sr.put(r, 5, 15, 'formula', fStr, cVal);
        });
        recTotalRow = 5 + state.recipe.length;
        sr.setHeight(recTotalRow, 28);
        sr.put(recTotalRow, 1, 8, 'str', 'ИТОГО СЫРЬЁ ПО РЕЦЕПТУРЕ (уходит на лист расчёта)', null, [recTotalRow, 2]);
        if (isPctRec) {
          sr.put(recTotalRow, 3, 16, 'formula', `SUM(C5:C${recTotalRow - 1})`, pctSum / 100);
          sr.put(recTotalRow, 4, 20, 'formula', `IF(ABS(C${recTotalRow}-1)<0.001,"OK 100%","≠ 100%!")`, Math.abs(pctSum - 100) < 0.05 ? 'OK 100%' : '≠ 100%!');
        } else {
          sr.put(recTotalRow, 3, 13, 'str', 'Автосвязь с 1-м листом →', null, [recTotalRow, 4]);
        }
        sr.put(recTotalRow, 5, 15, 'formula', `SUM(E5:E${recTotalRow - 1})`, Math.round(recSum * 100) / 100);

        sr.setHeight(recTotalRow + 2, 36);
        sr.put(recTotalRow + 2, 1, 21, 'str', 'В полной PRO-системе «Маржа 2.0» (7 листов) вы ведёте единую «Базу сырья» и до 150 позиций сразу: поменяли цену 1 компонента — пересчитался весь прайс!', null, [recTotalRow + 2, 5]);
        recSheetXml = sr.toXml([38, 18, 16, 15, 22], { tab: 'D97706', grid: false });
      }

      /* ===== TAB 1: 💰 Расчёт и Сценарии (no gridlines, Math.max heights, no single-cell merges!) ===== */
      const s1 = StyledXlsx.createSheetBuilder();
      s1.setHeight(1, 34); s1.setHeight(2, 24); s1.setHeight(3, 10); s1.setHeight(4, 26);
      s1.put(1, 1, 1, 'str', '  МАРЖА 2.0 — РАСЧЁТ СЕБЕСТОИМОСТИ, МАРЖИ И СЦЕНАРИЕВ', null, [1, 7]);
      s1.put(2, 1, 2, 'str', '  Жёлтые ячейки — ваш ввод   |   Серые — живые формулы   |   Мятные — чистая прибыль', null, [2, 7]);

      s1.put(4, 1, 3, 'str', '1. ПАРАМЕТРЫ ВАШЕГО РАСЧЁТА', null, [4, 3]);
      [5,6,8,9,10,11,12].forEach(r => s1.setHeight(r, 24));
      s1.setHeight(7, 30);
      s1.put(5, 1, 7, 'str', 'Компания / мастерская'); s1.put(5, 2, 9, 'str', brand, null, [5, 3]);
      s1.put(6, 1, 7, 'str', 'Товар / услуга'); s1.put(6, 2, 9, 'str', product, null, [6, 3]);
      s1.put(7, 1, 7, 'str', 'Режим и ценообразование'); s1.put(7, 2, 13, 'str', modeName + ' · ' + pricingModeLabel, null, [7, 3]);
      s1.put(8, 1, 8, 'str', 'Количество в смете (' + cat.unit + ')'); s1.put(8, 2, 11, 'num', scaleQty, null, [8, 3]);
      s1.put(9, 1, 8, 'str', 'Цена продажи за 1 ' + cat.unit + ' (₽)'); s1.put(9, 2, (cat.id === 'pvd' || kpHasCents) ? 15 : 10, 'num', kpUnitPrice, null, [9, 3]);
      s1.put(10, 1, 7, 'str', hasRecipe ? 'Сырьё по рецептуре (₽ / ' + cat.unit + ')' : 'Сырьё / закупка за 1 ' + cat.unit + ' (₽)');
      if (hasRecipe) {
        s1.put(10, 2, 15, 'formula', `'Ваша рецептура'!E${recTotalRow}`, baseCost, [10, 3]);
      } else {
        s1.put(10, 2, 10, 'num', baseCost, null, [10, 3]);
      }
      s1.put(11, 1, 8, 'str', 'ВЫРУЧКА ИТОГО (₽)'); s1.put(11, 2, 17, 'formula', 'B8*B9', scaleRevenue, [11, 3]);

      // Left side: 2. Expenses (clean white labels, yellow inputs, explicit units!)
      s1.setHeight(13, 26); s1.setHeight(14, 24);
      s1.put(13, 1, 3, 'str', '2. РАСХОДЫ И СЕБЕСТОИМОСТЬ', null, [13, 3]);
      s1.put(14, 1, 5, 'str', 'Статья расхода');
      s1.put(14, 2, 4, 'str', 'Ставка / база');
      s1.put(14, 3, 5, 'str', 'Итого (₽)');

      let rCur = 15;
      s1.setHeight(rCur, 24);
      const baseTotal = Math.round(baseCost * scaleQty * 100) / 100;
      s1.put(rCur, 1, 7, 'str', 'Сырьё / закупка (база)');
      s1.put(rCur, 2, hasRecipe ? 15 : 14, 'formula', 'B10', baseCost);
      s1.put(rCur, 3, 14, 'formula', 'B10*B8', baseTotal);

      const nonPctRefs = ['C15'];
      const pctRateRefs = [];
      let nonPctSumVal = baseTotal;
      let pctSumRate = 0;

      state.extras.forEach(ex => {
        if (!ex.on) return;
        if (ex.type === 'order' && isUnit) return;
        rCur++;
        s1.setHeight(rCur, 24);
        const exLabel = ex.type === 'order' ? safeExcelText(ex.name) + ' (фикс)' : safeExcelText(ex.name);
        s1.put(rCur, 1, 7, 'str', exLabel);
        if (ex.type === 'unit') {
          const valTot = Math.round(ex.val * scaleQty * 100) / 100;
          s1.put(rCur, 2, 10, 'num', ex.val);
          s1.put(rCur, 3, 14, 'formula', `B${rCur}*B8`, valTot);
          nonPctRefs.push(`C${rCur}`);
          nonPctSumVal += valTot;
        } else if (ex.type === 'pct') {
          const rDec = ex.val / 100;
          const valTot = Math.round(scaleRevenue * rDec * 100) / 100;
          s1.put(rCur, 2, 12, 'num', rDec);
          s1.put(rCur, 3, 14, 'formula', `B11*B${rCur}`, valTot);
          pctRateRefs.push(`B${rCur}`);
          pctSumRate += rDec;
        } else {
          s1.put(rCur, 2, 10, 'num', ex.val);
          s1.put(rCur, 3, 14, 'formula', `B${rCur}`, ex.val);
          nonPctRefs.push(`C${rCur}`);
          nonPctSumVal += ex.val;
        }
      });

      if (c.overheadOn && c.fixedMonthly > 0) {
        rCur++;
        s1.setHeight(rCur, 24);
        const ovScale = Math.round((isMonth ? c.fixedMonthly : (c.fixedMonthly / c.overheadDivisor) * scaleQty) * 100) / 100;
        s1.put(rCur, 1, 7, 'str', isMonth ? 'Постоянные расходы (месяц)' : 'Доля аренды и рекламы (пост.)');
        s1.put(rCur, 2, 10, 'num', ovScale);
        s1.put(rCur, 3, 14, 'formula', `B${rCur}`, ovScale);
        nonPctRefs.push(`C${rCur}`);
        nonPctSumVal += ovScale;
      }

      const lastExpRow = rCur;
      const totCostRow = lastExpRow + 1;
      const totalCostNum = Math.round((nonPctSumVal + scaleRevenue * pctSumRate) * 100) / 100;
      s1.setHeight(totCostRow, 26);
      s1.put(totCostRow, 1, 8, 'str', 'ИТОГО СЕБЕСТОИМОСТЬ (₽)', null, [totCostRow, 2]);
      s1.put(totCostRow, 3, 17, 'formula', `SUM(C15:C${lastExpRow})`, totalCostNum);

      // Left side: 3. Financial Summary
      const finHdr = totCostRow + 2;
      const taxRow = finHdr + 1;
      const profRow = finHdr + 2;
      const margRow = finHdr + 3;
      const mkupRow = finHdr + 4;
      const taxNum = Math.round(computeTax(scaleRevenue, totalCostNum) * 100) / 100;
      const profNum = Math.round((scaleRevenue - totalCostNum - taxNum) * 100) / 100;
      const margNum = scaleRevenue > 0 ? Math.round((profNum / scaleRevenue) * 10000) / 10000 : 0;
      const mkupNum = totalCostNum > 0 ? Math.round(((scaleRevenue - totalCostNum) / totalCostNum) * 10000) / 10000 : 0;

      s1.setHeight(finHdr, 26); s1.setHeight(taxRow, 24); s1.setHeight(profRow, 32); s1.setHeight(margRow, 24); s1.setHeight(mkupRow, 24);
      s1.put(finHdr, 1, 3, 'str', '3. ФИНАНСОВЫЙ ИТОГ', null, [finHdr, 3]);
      s1.put(taxRow, 1, 7, 'str', taxLabelText(), null, [taxRow, 2]);
      s1.put(taxRow, 3, 14, 'formula', makeTaxExpr('B11', `C${totCostRow}`), taxNum);
      s1.put(profRow, 1, 8, 'str', 'ЧИСТАЯ ПРИБЫЛЬ ИТОГО (₽)', null, [profRow, 2]);
      s1.put(profRow, 3, profNum < 0 ? 25 : 19, 'formula', `B11-C${totCostRow}-C${taxRow}`, profNum);
      s1.put(margRow, 1, 7, 'str', 'Чистая маржа (%)', null, [margRow, 2]);
      s1.put(margRow, 3, 16, 'formula', `IFERROR(C${profRow}/B11,0)`, margNum);
      s1.put(mkupRow, 1, 7, 'str', 'Наценка на себестоимость (%)', null, [mkupRow, 2]);
      s1.put(mkupRow, 3, 16, 'formula', `IFERROR((B11-C${totCostRow})/C${totCostRow},0)`, mkupNum);

      // Right side (E:G): 4. Health & Red Price (NO single-cell merges!)
      const nonPctExpr = `(${nonPctRefs.join('+')})`;
      const pctRateExpr = pctRateRefs.length ? `(${pctRateRefs.join('+')})` : '0';

      s1.put(4, 5, 3, 'str', '4. ДИАГНОСТИКА ЦЕНЫ И МАРЖИ', null, [4, 7]);
      s1.setHeight(5, 26); s1.setHeight(6, 30); s1.setHeight(7, 26);
      const healthText = profNum < 0 ? 'УБЫТОК — поднимите цену!' : (margNum >= 0.25 ? 'Отличная маржа (≥ 25%)' : (margNum >= 0.12 ? 'Средняя маржа (12–25%)' : 'Опасно низкая (< 12%)'));
      s1.put(5, 5, 7, 'str', 'Статус прибыльности');
      s1.put(5, 6, profNum < 0 ? 25 : 20, 'formula', `IF(C${profRow}<0,"УБЫТОК — поднимите цену!",IF(C${margRow}>=0.25,"Отличная маржа (≥ 25%)",IF(C${margRow}>=0.12,"Средняя маржа (12–25%)","Опасно низкая (< 12%)")))`, healthText, [5, 7]);

      const effZeroTax = c.effZeroTax !== undefined ? c.effZeroTax : taxOnRevRate;
      const denomBe = 1 - pctSumRate - effZeroTax;
      const minPriceNum = denomBe > 0 ? Math.round(((nonPctSumVal / scaleQty) / denomBe) * 100) / 100 : 0;
      const minPriceFormula = `IF((1-${pctRateExpr}-${effZeroTax.toFixed(4)})<=0,0,IFERROR((${nonPctExpr}/B8)/(1-${pctRateExpr}-${effZeroTax.toFixed(4)}),0))`;
      s1.put(6, 5, 7, 'str', '«Красная цена» (ноль за 1 ед.)');
      s1.put(6, 6, 25, 'formula', minPriceFormula, minPriceNum, [6, 7]);

      s1.put(7, 5, 7, 'str', 'Запас прочности цены (%)');
      const safetyNum = kpUnitPrice > 0 ? Math.round(((kpUnitPrice - minPriceNum) / kpUnitPrice) * 10000) / 10000 : 0;
      s1.put(7, 6, 16, 'formula', 'IFERROR((B9-F6)/B9,0)', safetyNum, [7, 7]);

      // Right side: 5. Honest Matrix of Discounts
      s1.setHeight(9, 26); s1.setHeight(10, 24);
      s1.put(9, 5, 3, 'str', '5. ЧЕСТНАЯ МАТРИЦА ЦЕН И СКИДОК (с пересчётом % комиссий)', null, [9, 7]);
      s1.put(10, 5, 5, 'str', 'Сценарий цены');
      s1.put(10, 6, 5, 'str', 'Выручка (₽)');
      s1.put(10, 7, 6, 'str', 'Чистая прибыль');

      const scenarios = [
        [11, 'Скидка −30% (глубокий опт)', 0.7],
        [12, 'Скидка −20% (опт / акция)', 0.8],
        [13, 'Скидка −10% (лояльность)', 0.9],
        [14, 'Текущая цена (база)', 1.0],
        [15, 'Повышение цены +10%', 1.1]
      ];
      scenarios.forEach(([rr, lbl, mult]) => {
        s1.setHeight(rr, 24);
        const revRef = `F${rr}`;
        const revVal = Math.round(scaleRevenue * mult * 100) / 100;
        const costF = `(${nonPctExpr}+${revRef}*${pctRateExpr})`;
        const costVal = nonPctSumVal + revVal * pctSumRate;
        const tF = makeTaxExpr(revRef, costF);
        const profVal = Math.round((revVal - costVal - computeTax(revVal, costVal)) * 100) / 100;
        s1.put(rr, 5, mult === 1.0 ? 8 : 7, 'str', lbl);
        s1.put(rr, 6, 14, 'formula', `B11*${mult}`, revVal);
        s1.put(rr, 7, profVal < 0 ? 25 : 18, 'formula', `${revRef}-${costF}-${tF}`, profVal);
      });

      // Right side: 6. Raw Material Stress Test
      s1.setHeight(17, 26); s1.setHeight(18, 24);
      s1.put(17, 5, 3, 'str', '6. СТРЕСС-ТЕСТ: ЕСЛИ СЫРЬЁ ПОДОРОЖАЕТ', null, [17, 7]);
      s1.put(18, 5, 5, 'str', 'Рост закупки / сырья');
      s1.put(18, 6, 5, 'str', 'Доп. расход (₽)');
      s1.put(18, 7, 6, 'str', 'Прибыль останется');

      [[19, 'Сырьё вырастет на +10%', 0.1], [20, 'Сырьё вырастет на +20%', 0.2]].forEach(([rr, lbl, inc]) => {
        s1.setHeight(rr, 24);
        const deltaVal = Math.round(baseTotal * inc * 100) / 100;
        const newCostF = `(C${totCostRow}+F${rr})`;
        const newCostVal = totalCostNum + deltaVal;
        const tF = makeTaxExpr('B11', newCostF);
        const pVal = Math.round((scaleRevenue - newCostVal - computeTax(scaleRevenue, newCostVal)) * 100) / 100;
        s1.put(rr, 5, 7, 'str', lbl);
        s1.put(rr, 6, 14, 'formula', `C15*${inc}`, deltaVal);
        s1.put(rr, 7, pVal < 0 ? 25 : 18, 'formula', `B11-${newCostF}-${tF}`, pVal);
      });

      // Navigation cards (includes Recipe tab mention if 4 tabs!)
      s1.setHeight(22, 26); s1.setHeight(23, 40); s1.setHeight(24, 40); s1.setHeight(25, 28);
      s1.put(22, 5, 3, 'str', 'НАВИГАЦИЯ ПО КНИГЕ «МАРЖА 2.0»', null, [22, 7]);
      s1.put(23, 5, 21, 'str', (hasRecipe ? 'Вкладки «Ваша рецептура» и «Смета для клиента (А4)» — живой рецепт и чистый печатный бланк КП без вашей себестоимости.' : 'Вкладка «Смета для клиента (А4)» — чистый печатный бланк КП без вашей себестоимости. Сохраняйте в PDF и отправляйте заказчику!'), null, [23, 7]);
      s1.put(24, 5, 21, 'str', 'Вкладка «Что внутри PRO» — сравнение с полной версией (до 150 позиций, цена от маржи % построчно, План-Факт на 200 заказов).', null, [24, 7]);
      const ctaUrl = (SITE_URL || 'https://marzha2.ru/') + '#pricing';
      s1.put(25, 5, 29, 'formula', `HYPERLINK("${ctaUrl}","→ Полная PRO-версия (150 позиций): 990 ₽ | ALL-IN: 2 490 ₽")`, '→ Полная PRO-версия (150 позиций): 990 ₽ | ALL-IN: 2 490 ₽', [25, 7]);

      sheets.push({ name: 'Расчёт и Сценарии', xml: s1.toXml([36, 17, 18, 3, 30, 17, 19], { tab: '065F46', grid: false }) });

      if (hasRecipe) {
        sheets.push({ name: 'Ваша рецептура', xml: recSheetXml });
      }

      /* ===== TAB 2 (or 3): Смета для клиента (А4) — 100% CLEAN CLIENT PRINT AREA ===== */
      const sk = StyledXlsx.createSheetBuilder();
      const kpIdx = sheets.length;
      const todayStr = new Date().toLocaleDateString('ru-RU');
      sk.setHeight(1, 38); sk.setHeight(2, 24); sk.setHeight(3, 10);
      sk.setHeight(4, 26); sk.setHeight(5, 28); sk.setHeight(6, 34); sk.setHeight(7, 34); sk.setHeight(8, 34); sk.setHeight(9, 10);
      sk.setHeight(10, 30); sk.setHeight(11, 28); sk.setHeight(12, 25); sk.setHeight(13, 25); sk.setHeight(14, 25); sk.setHeight(15, 25);
      sk.setHeight(16, 26); sk.setHeight(17, 30); sk.setHeight(18, 34); sk.setHeight(19, 12);
      sk.setHeight(20, 26); sk.setHeight(21, 25); sk.setHeight(22, 25); sk.setHeight(23, 25); sk.setHeight(24, 25);
      sk.setHeight(25, 12); sk.setHeight(26, 28); sk.setHeight(27, 12); sk.setHeight(28, 76);

      // Clean client-facing banner (NO internal seller hints inside Print_Area A1:F26!)
      sk.put(1, 1, 26, 'str', '  КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ И СМЕТА', null, [1, 6]);
      sk.put(2, 1, 2, 'formula', `"  Поставщик: "&'Расчёт и Сценарии'!B5&"   |   Дата: ${todayStr}"`, `  Поставщик: ${brand}   |   Дата: ${todayStr}`, [2, 6]);

      sk.put(4, 1, 30, 'str', '1. ИСПОЛНИТЕЛЬ', null, [4, 3]);
      sk.put(4, 4, 3, 'str', '2. ЗАКАЗЧИК И ПАРАМЕТРЫ', null, [4, 6]);

      sk.put(5, 1, 34, 'str', 'Компания / мастер:', null, [5, 2]);
      sk.put(5, 3, 8, 'formula', `'Расчёт и Сценарии'!B5`, brand);
      sk.put(5, 4, 34, 'str', 'Клиент / компания:');
      sk.put(5, 5, 9, 'str', 'Укажите имя или компанию клиента', null, [5, 6]);

      sk.put(6, 1, 34, 'str', 'Телефон / мессенджер:', null, [6, 2]);
      sk.put(6, 3, 9, 'str', '+7 (999) 000-00-00');
      sk.put(6, 4, 34, 'str', 'Дата и номер КП:');
      sk.put(6, 5, 9, 'str', todayStr);
      sk.put(6, 6, 9, 'str', '№ КП-001');

      sk.put(7, 1, 34, 'str', 'ИНН / реквизиты:', null, [7, 2]);
      sk.put(7, 3, 9, 'str', 'Самозанятый / ИП (ИНН)');
      sk.put(7, 4, 34, 'str', 'Срок действия КП:');
      sk.put(7, 5, 9, 'str', '14 календарных дней', null, [7, 6]);

      sk.put(8, 1, 34, 'str', 'Формат заказа:', null, [8, 2]);
      sk.put(8, 3, 13, 'str', modeName);
      sk.put(8, 4, 34, 'str', 'Примечание:');
      sk.put(8, 5, 9, 'str', 'Индивидуальный расчёт', null, [8, 6]);

      // Clean client table headers
      sk.put(10, 1, 5, 'str', '№');
      sk.put(10, 2, 5, 'str', 'Наименование товара / услуги', null, [10, 3]);
      sk.put(10, 4, 5, 'str', 'Кол-во (' + cat.unit + ')');
      sk.put(10, 5, 5, 'str', 'Цена за 1 ' + cat.unit);
      sk.put(10, 6, 6, 'str', 'Сумма (₽)');

      const kpPriceStyle = (cat.id === 'pvd' || kpHasCents) ? 15 : 14;
      sk.put(11, 1, 24, 'num', 1);
      sk.put(11, 2, 8, 'formula', `'Расчёт и Сценарии'!B6`, product, [11, 3]);
      sk.put(11, 4, 24, 'formula', `'Расчёт и Сценарии'!B8`, scaleQty);
      sk.put(11, 5, kpPriceStyle, 'formula', `'Расчёт и Сценарии'!B9`, kpUnitPrice);
      sk.put(11, 6, 17, 'formula', 'IF(B11="","",D11*E11)', scaleRevenue);

      [12, 13, 14, 15].forEach((rr, idx) => {
        const posNum = idx + 2;
        sk.put(rr, 1, 23, 'formula', `IF(B${rr}="","",${posNum})`, '');
        sk.put(rr, 2, 9, 'str', '', null, [rr, 3]);
        sk.put(rr, 4, 35, 'str', '');
        sk.put(rr, 5, 10, 'str', '');
        sk.put(rr, 6, 14, 'formula', `IF(B${rr}="","",IFERROR(D${rr}*E${rr},0))`, '');
      });

      sk.put(16, 1, 34, 'str', 'Подытог по позициям:', null, [16, 5]);
      sk.put(16, 6, 17, 'formula', 'SUM(F11:F15)', scaleRevenue);

      sk.put(17, 1, 34, 'str', 'Дополнительная скидка на КП (%):', null, [17, 4]);
      sk.put(17, 5, 12, 'num', 0);
      sk.put(17, 6, 14, 'formula', 'F16*E17', 0);

      sk.put(18, 1, 29, 'str', '  ИТОГО К ОПЛАТЕ:', null, [18, 5]);
      sk.put(18, 6, 28, 'formula', 'F16-F17', scaleRevenue);

      sk.put(20, 1, 30, 'str', '3. УСЛОВИЯ ОПЛАТЫ, СРОКИ И ДОСТАВКА', null, [20, 6]);
      sk.put(21, 1, 34, 'str', 'Условия оплаты:', null, [21, 2]);
      sk.put(21, 3, 9, 'str', 'Предоплата 50% при запуске, 50% перед отгрузкой / сдачей', null, [21, 6]);
      sk.put(22, 1, 34, 'str', 'Срок выполнения:', null, [22, 2]);
      sk.put(22, 3, 9, 'str', '3–5 рабочих дней с момента согласования и предоплаты', null, [22, 6]);
      sk.put(23, 1, 34, 'str', 'Доставка и упаковка:', null, [23, 2]);
      sk.put(23, 3, 9, 'str', 'Самовывоз, курьер или ТК (СДЭК / ПЭК) в защитной упаковке', null, [23, 6]);
      sk.put(24, 1, 34, 'str', 'Гарантия:', null, [24, 2]);
      sk.put(24, 3, 9, 'str', 'Гарантия качества и замена при производственном браке', null, [24, 6]);

      sk.put(26, 1, 34, 'str', 'Исполнитель: ______________________ / подпись', null, [26, 3]);
      sk.put(26, 4, 34, 'str', 'Согласовано (Заказчик): ______________________', null, [26, 6]);

      // Seller instructions STRICTLY OUTSIDE Print_Area A1:F26!
      sk.put(28, 1, 21, 'str', 'Подсказка для вас (в PDF НЕ попадёт!): жёлтые ячейки выше (строки 2–5, реквизиты и доп. скидка E17) можно править прямо в Excel. Чтобы отправить клиенту: Файл → Печать → Сохранить как PDF (область A1:F26 уже выровнена на 1 лист А4, ваша себестоимость и прибыль скрыты).', null, [28, 6]);

      sheets.push({ name: 'Смета для клиента (А4)', xml: sk.toXml([6, 24, 28, 17, 17, 19], { tab: '0F172A', grid: false, fitA4: true }) });
      definedNames.push({ name: '_xlnm.Print_Area', localSheetId: kpIdx, ref: `'Смета для клиента (А4)'!$A$1:$F$26` });

      /* ===== FINAL TAB: Что внутри PRO ===== */
      const sp = StyledXlsx.createSheetBuilder();
      sp.setHeight(1, 34); sp.setHeight(2, 26); sp.setHeight(3, 10); sp.setHeight(4, 26); sp.setHeight(5, 26);
      sp.put(1, 1, 1, 'str', '  МАРЖА 2.0 PRO — ЧТО ОТКРОЕТСЯ В ПОЛНОЙ СИСТЕМЕ', null, [1, 6]);
      sp.put(2, 1, 2, 'str', '  Готовый файл Microsoft Excel (.xlsx) без макросов — работает на ПК и в Google Таблицах', null, [2, 6]);

      sp.put(4, 1, 3, 'str', '1. СРАВНЕНИЕ: БЕСПЛАТНЫЙ LITE VS ПОЛНАЯ PRO-СИСТЕМА', null, [4, 6]);
      sp.put(5, 1, 5, 'str', 'Возможность', null, [5, 2]);
      sp.put(5, 3, 4, 'str', 'Бесплатный Lite', null, [5, 4]);
      sp.put(5, 5, 6, 'str', 'Полная PRO-система «Маржа 2.0»', null, [5, 6]);

      const comp = [
        ['Количество позиций в прайсе', '1 основной товар', 'Весь ассортимент (до 150 позиций) на одном экране'],
        ['База сырья / закупки / расходников', 'Ввод вручную', 'До 150 позиций! Поменяли цену 1 раз → пересчёт всего прайса'],
        ['Способы задания цены', 'На 1 расчёт', 'Построчно в прайсе: Цена вручную, По марже % или По наценке %'],
        ['Рецептуры (ТТК в г/мл или % + отходы)', 'По 1 товару (в режимах ТТК и ПВД)', 'Отдельный 7-й лист на десятки техкарт с контролем 100%'],
        ['Проверка опта (−10/−20/−30%) и акций WB', 'По 1 товару', 'Автоматически по всем 150 позициям + красная подсветка убытка'],
        ['Бланк КП и Смета в PDF (А4)', 'До 5 строк вручную', 'До 10 позиций из списка прайса + скрытый блок вашей прибыли'],
        ['Учёт заказов и План-Факт месяца', 'Нет', 'Журнал на 200 заказов, налоговый щит УСН 15% и ТОП товаров'],
        ['Формат и совместимость', 'Lite Excel (.xlsx)', 'PRO Excel (.xlsx) без макросов — ПК + Google Таблицы']
      ];
      comp.forEach(([f, l, p], i) => {
        const rr = 6 + i; sp.setHeight(rr, 32);
        sp.put(rr, 1, 8, 'str', f, null, [rr, 2]);
        sp.put(rr, 3, 13, 'str', l, null, [rr, 4]);
        sp.put(rr, 5, 21, 'str', p, null, [rr, 6]);
      });

      sp.setHeight(15, 26); sp.setHeight(16, 26); sp.setHeight(17, 30);
      sp.put(15, 1, 3, 'str', '2. ЖИВОЙ ПРИМЕР ДАШБОРДА «ПЛАН-ФАКТ» ИЗ PRO (ПОМЕНЯЙТЕ ЦЕЛЬ В A17!)', null, [15, 6]);
      sp.put(16, 1, 4, 'str', 'Цель прибыли на руки (жёлтая)', null, [16, 2]);
      sp.put(16, 3, 6, 'str', 'Чистая прибыль факт');
      sp.put(16, 4, 5, 'str', 'Осталось до цели');
      sp.put(16, 5, 5, 'str', 'Прогресс к цели (живая формула)', null, [16, 6]);
      sp.put(17, 1, 10, 'num', 150000, null, [17, 2]);
      sp.put(17, 3, 19, 'num', 108500);
      sp.put(17, 4, 14, 'formula', 'MAX(0,A17-C17)', 41500);
      sp.put(17, 5, 22, 'formula', 'REPT("█",ROUND(MAX(0,MIN(1,IFERROR(C17/A17,0)))*12,0))&REPT("░",12-ROUND(MAX(0,MIN(1,IFERROR(C17/A17,0)))*12,0))&" "&ROUND(IFERROR(C17/A17,0)*100,0)&"%"', '█████████░░░ 72%', [17, 6]);

      sp.setHeight(19, 26);
      sp.put(19, 1, 3, 'str', '3. ВСЕ 5 ГОТОВЫХ БИЗНЕС-МОДЕЛЕЙ «МАРЖА 2.0» (ОПЛАТА 1 РАЗ, НАВСЕГДА)', null, [19, 6]);
      const models = [
        ['1. Производство и крафт (6 листов)', 'До 150 позиций, цена от маржи/наценки %, опт −10/−20/−30%, КП А4, План-Факт (200 заказов)', 990],
        ['2. Кондитерка и Общепит с ТТК (7 листов)', 'Техкарты в г/мл, пересчёт нетто/брутто и потерь, автоперенос в прайс и КП А4', 990],
        ['3. Маркетплейсы WB / Ozon (6 листов)', 'Закупка+ФФ, % выкупа, обратная логистика, комиссия, ДРР, ROI и проверка акций −15%', 990],
        ['4. Услуги, время и выезд (6 листов)', 'Длительность (ч), % мастеру, расходники, выезд, прибыль в час (₽/ч) и абонементы', 990],
        ['5. Плёнка ПВД и смеси % (7 листов)', 'Рецептура в % с контролем суммы 100%, % тех. отхода, переделы, расчёт ₽/кг и КП А4', 990],
        ['★ БИБЛИОТЕКА ALL-IN (все 5 моделей сразу)', 'Все 5 файлов Excel (.xlsx) до 150 позиций сразу (выгода 50%)', 2490]
      ];
      models.forEach(([mn, md, mp], i) => {
        const rr = 20 + i; sp.setHeight(rr, 32);
        const isAll = i === 5;
        sp.put(rr, 1, isAll ? 21 : 8, 'str', mn, null, [rr, 2]);
        sp.put(rr, 3, isAll ? 21 : 7, 'str', md, null, [rr, 5]);
        sp.put(rr, 6, isAll ? 18 : 17, 'num', mp);
      });

      sp.setHeight(27, 34);
      sp.put(27, 1, 29, 'formula', `HYPERLINK("${ctaUrl}","  → Открыть все 5 PRO-моделей на marzha2.ru (оплата 1 раз, навсегда без подписок)")`, '  → Открыть все 5 PRO-моделей на marzha2.ru (оплата 1 раз, навсегда без подписок)', [27, 6]);

      sheets.push({ name: 'Что внутри PRO', xml: sp.toXml([24, 18, 22, 18, 24, 18], { tab: '047857', grid: false }) });

      const xlsxBytes = StyledXlsx.buildWorkbook(sheets, definedNames);
      const blob = new Blob([xlsxBytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const safeName = 'Marzha2_Lite_' + translitFilename(product) + '.xlsx';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = safeName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 2500);

      const tabNames = hasRecipe ? '4 вкладки: расчёт, рецептура, смета А4 и обзор PRO' : '3 вкладки: расчёт, смета А4 и обзор PRO';
      const btnSpan = $('excelBtn').querySelector('span');
      if (btnSpan) {
        const oldTxt = btnSpan.textContent;
        btnSpan.textContent = '✓ Файл скачан!';
        setTimeout(() => { btnSpan.textContent = oldTxt; }, 2200);
      }
      showMsg(`Файл ${safeName} скачан (${tabNames}).`);
      showPostExportBridge(safeName, c);
    }

    function showPostExportBridge(fileName, c) {
      try { if (sessionStorage.getItem('marzha2_hide_bridge') === '1') return; } catch (e) {}
      const prodName = ($('productName').value || c.cat.product).trim();
      $('postExportTitle').textContent = `✓ Готово: ${fileName}`;
      $('postExportBody').innerHTML = `Вы посчитали <strong>1 позицию</strong> («${escHtml(prodName.slice(0, 42))}», маржа <strong>${c.margin.toFixed(1)}%</strong>). В PRO-системе «${escHtml(c.cat.label)}» до <strong>150 позиций</strong> пересчитываются за 1 клик при росте цен сырья + План-Факт на 200 заказов.`;
      $('postExportCard').classList.remove('hidden');
    }

    /* ==================== A4 PDF QUOTE MODAL (UP TO 3 POSITIONS) ==================== */
    function openPdfModal() {
      if (typeof window.m2Track === 'function') window.m2Track('open_pdf');
      if (!state.lastCalc) calc(false);
      const c = state.lastCalc;
      lastFocusedEl = document.activeElement;
      $('pdfSeller').value = ($('brandName').value || c.cat.brand).trim();
      renderPdfEditorItems();
      renderA4Preview();
      document.body.classList.add('modal-open');
      $('pdfModal').classList.add('open');
      $('closePdfModalBtn').focus();
    }

    function closePdfModal() {
      $('pdfModal').classList.remove('open');
      document.body.classList.remove('modal-open');
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
    }

    function renderPdfEditorItems() {
      const c = state.lastCalc;
      const box = $('pdfItemsBox');
      box.innerHTML = '';
      const mainUnitPrice = Math.round(c.effPrice * 100) / 100;
      const mainHasCents = Math.abs(mainUnitPrice - Math.round(mainUnitPrice)) > 0.001;
      const mainName = ($('productName').value || c.cat.product).trim();

      // Row 1: Locked live from calculator (zero cost exposure, exact match with A4 & Excel!)
      const mainCard = document.createElement('div');
      mainCard.className = 'pdf-item-card';
      mainCard.innerHTML = `
        <div class="pdf-item-head">
          <span>Позиция 1 (из калькулятора)</span>
          <strong class="tnum" style="color:var(--brand);">${fmt(Math.round(mainUnitPrice * c.scaleQty * 100) / 100)}</strong>
        </div>
        <div style="font-size:0.82rem;font-weight:600;color:var(--ink);">${escHtml(mainName)}</div>
        <div style="font-size:0.75rem;color:var(--muted);" class="tnum">${c.scaleQty} ${escHtml(c.cat.unit)} × ${(c.cat.id === 'pvd' || mainHasCents) ? fmtDec(mainUnitPrice) : fmt(mainUnitPrice)}</div>
      `;
      box.appendChild(mainCard);

      // Rows 2–3: Up to 2 optional extra positions
      pdfExtraItems.forEach((it, idx) => {
        const card = document.createElement('div');
        card.className = 'pdf-item-card';
        card.innerHTML = `
          <div class="pdf-item-head">
            <span>Позиция ${idx + 2} (дополнительная)</span>
            <button type="button" class="btn-ghost" data-pdfdel="${idx}" style="color:var(--danger);padding:2px 6px;">Удалить ×</button>
          </div>
          <input type="text" placeholder="Например: Подарочная упаковка или доставка" value="${escHtml(it.name)}" data-pdfi="${idx}" data-pdfk="name" />
          <div class="pdf-item-nums">
            <label class="f">Кол-во
              <input type="number" inputmode="decimal" min="1" step="1" value="${parseNum(it.qty, 1, 1e6)}" data-pdfi="${idx}" data-pdfk="qty" />
            </label>
            <label class="f">Цена за 1 ед. (₽)
              <input type="number" inputmode="decimal" min="0" step="10" value="${parseNum(it.price, 0, 1e9)}" data-pdfi="${idx}" data-pdfk="price" />
            </label>
          </div>
        `;
        box.appendChild(card);
      });

      box.querySelectorAll('input').forEach(inp => {
        inp.addEventListener('input', e => {
          const i = Number(e.target.dataset.pdfi), k = e.target.dataset.pdfk;
          if (!pdfExtraItems[i]) return;
          pdfExtraItems[i][k] = k === 'name' ? e.target.value : parseNum(e.target.value, k === 'qty' ? 1 : 0, 1e9);
          renderA4Preview();
        });
      });
      box.querySelectorAll('[data-pdfdel]').forEach(btn => {
        btn.addEventListener('click', () => {
          pdfExtraItems.splice(Number(btn.dataset.pdfdel), 1);
          renderPdfEditorItems();
          renderA4Preview();
        });
      });

      const count = 1 + pdfExtraItems.length;
      $('pdfCountBadge').textContent = String(count);
      const addBtn = $('addPdfItemBtn');
      addBtn.disabled = count >= 3;
      addBtn.textContent = count >= 3 ? 'Макс. 3 позиции' : `+ Добавить позицию (${count}/3)`;
    }

    function renderA4Preview() {
      const c = state.lastCalc;
      if (!c) return;
      const seller = ($('pdfSeller').value || c.cat.brand).trim();
      const phone = ($('pdfPhone').value || '').trim();
      const client = ($('pdfClient').value || 'Заказчик').trim();
      const num = ($('pdfNum').value || 'КП-001').trim();
      const terms = ($('pdfTerms').value || '').trim();
      const today = new Date().toLocaleDateString('ru-RU');

      const mainUnitPrice = Math.round(c.effPrice * 100) / 100;
      const mainHasCents = Math.abs(mainUnitPrice - Math.round(mainUnitPrice)) > 0.001;
      const rows = [{
        name: ($('productName').value || c.cat.product).trim(),
        qty: c.scaleQty,
        unit: c.cat.unit,
        price: mainUnitPrice
      }];
      pdfExtraItems.forEach(it => {
        if (it.name && it.name.trim()) {
          rows.push({ name: it.name.trim(), qty: parseNum(it.qty, 1, 1e6), unit: 'шт.', price: parseNum(it.price, 0, 1e9) });
        }
      });

      let total = 0;
      const rowsHtml = rows.map((r, i) => {
        const sum = Math.round(r.qty * r.price * 100) / 100;
        total += sum;
        const pStr = (i === 0 && (c.cat.id === 'pvd' || mainHasCents)) ? fmtDec(r.price) : fmt(r.price);
        return `<tr>
          <td>${i + 1}</td>
          <td><strong>${escHtml(r.name)}</strong></td>
          <td class="num">${r.qty.toLocaleString('ru-RU')} ${escHtml(r.unit)}</td>
          <td class="num">${pStr}</td>
          <td class="num"><strong>${fmt(sum)}</strong></td>
        </tr>`;
      }).join('');

      $('a4PreviewSheet').innerHTML = `
        <div class="a4-head">
          <div>
            <div class="a4-brand">${escHtml(seller)}</div>
            <div style="font-size:11px;color:#475569;margin-top:2px;">${escHtml(phone)}</div>
          </div>
          <div class="a4-meta">
            <strong>КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ</strong>
            <div>№ ${escHtml(num)} от ${escHtml(today)}</div>
          </div>
        </div>
        <div class="a4-parties">
          <div class="a4-party"><b>Исполнитель</b>${escHtml(seller)}${phone ? '<br/>' + escHtml(phone) : ''}</div>
          <div class="a4-party"><b>Заказчик</b>${escHtml(client)}</div>
        </div>
        <table class="a4-table">
          <thead><tr><th style="width:28px;">№</th><th>Наименование</th><th class="num">Кол-во</th><th class="num">Цена</th><th class="num">Сумма</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="a4-total tnum"><span>ИТОГО К ОПЛАТЕ:</span><span>${fmt(total)}</span></div>
        ${terms ? `<div class="a4-terms"><strong>Условия:</strong> ${escHtml(terms)}</div>` : ''}
        <div class="a4-sign">
          <div>Исполнитель: ____________________ / ${escHtml(seller)}</div>
          <div>Согласовано: ____________________</div>
        </div>
        <div class="a4-foot">Сформировано в калькуляторе Маржа 2.0 · marzha2.ru</div>
      `;
    }

    function printA4Pdf() {
      renderA4Preview();
      const mount = $('pdfPrintMount');
      mount.innerHTML = '';
      mount.appendChild($('a4PreviewSheet').cloneNode(true));
      document.body.classList.add('printing-pdf');
      let cleaned = false;
      const mql = window.matchMedia ? window.matchMedia('print') : null;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        document.body.classList.remove('printing-pdf');
        mount.innerHTML = '';
        window.removeEventListener('afterprint', cleanup);
        if (mql && mql.removeEventListener) mql.removeEventListener('change', onMql);
      };
      const onMql = e => { if (!e.matches) cleanup(); };
      window.addEventListener('afterprint', cleanup);
      if (mql && mql.addEventListener) mql.addEventListener('change', onMql);
      window.print();
    }

    /* ==================== PRIVATE SHARE LINK (#calc=v1.<base64url>, 0 SERVER!) ==================== */
    function toBase64Url(bytes) {
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    function fromBase64Url(str) {
      const pad = '='.repeat((4 - (str.length % 4)) % 4);
      const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    function buildShareHash() {
      const cleanStr = s => String(s ?? '').replace(/[\x00-\x1F\x7F]/g, '').slice(0, 80);
      const data = {
        v: 1, c: state.catId, m: state.calcMode, pm: state.priceMode, tp: state.targetPct,
        tx: state.taxMode, tr: state.customTaxRate, tb: state.customTaxBase, oh: state.includeOverhead ? 1 : 0,
        bc: parseNum($('baseCost').value, 0, 1e9), p: parseNum($('price').value, 0, 1e9),
        bq: parseNum($('batchQty').value, 1, 1e9), bd: parseNum($('batchDiscount').value, 0, 90),
        mq: parseNum($('monthQty').value, 1, 1e9), fm: parseNum($('fixedMonthly').value, 0, 1e10),
        od: parseNum($('overheadDivisor').value, 1, 1e9), sh: state.serviceHours,
        wl: [state.wbLogTo, state.wbLogBack, state.wbBuyout],
        bn: cleanStr($('brandName').value), pn: cleanStr($('productName').value),
        ex: state.extras.slice(0, 15).map(e => [e.on ? 1 : 0, cleanStr(e.name), e.type, e.val]),
        rc: state.recipe.slice(0, MAX_FREE_RECIPE).map(r => [cleanStr(r.name), r.unitPrice, r.qty, r.loss])
      };
      return '#calc=v1.' + toBase64Url(new TextEncoder().encode(JSON.stringify(data)));
    }
    function loadFromShareHash() {
      try {
        const h = window.location.hash || '';
        if (!h.startsWith('#calc=v1.') || h.length > 4096) return false;
        const jsonStr = new TextDecoder().decode(fromBase64Url(h.slice(9)));
        const d = JSON.parse(jsonStr);
        if (!d || typeof d !== 'object' || d.v !== 1) return false;
        const has = k => Object.prototype.hasOwnProperty.call(d, k);
        const validCat = CATEGORIES.find(c => c.id === d.c);
        if (!validCat) return false;
        const cleanStr = s => String(s ?? '').replace(/[\x00-\x1F\x7F]/g, '').slice(0, 100);
        state.catId = validCat.id;
        state.isSharedView = true;
        state.calcMode = ['unit', 'batch', 'month'].includes(d.m) ? d.m : (validCat.defaultMode || 'batch');
        state.priceMode = ['price', 'margin', 'markup'].includes(d.pm) ? d.pm : 'price';
        state.targetPct = has('tp') ? parseNum(d.tp, 0, 5000) : 35;
        state.taxMode = ['4', '6', '15', 'custom'].includes(String(d.tx)) ? String(d.tx) : String(validCat.tax);
        state.customTaxRate = has('tr') ? parseNum(d.tr, 0, 100) : 6;
        state.customTaxBase = d.tb === 'profit' ? 'profit' : 'revenue';
        state.includeOverhead = Boolean(d.oh);
        state.serviceHours = has('sh') ? parseNum(d.sh, 0.25, 100) : 1.5;
        if (Array.isArray(d.wl) && d.wl.length === 3) {
          state.wbLogTo = parseNum(d.wl[0], 0, 1e6);
          state.wbLogBack = parseNum(d.wl[1], 0, 1e6);
          state.wbBuyout = parseNum(d.wl[2], 5, 100);
        }
        state.extras = Array.isArray(d.ex) && d.ex.length
          ? d.ex.slice(0, 15).map(e => ({ on: Boolean(e && e[0]), name: cleanStr(e && e[1]), type: ['unit','pct','order'].includes(e && e[2]) ? e[2] : 'unit', val: parseNum(e && e[3], 0, 1e9) }))
          : JSON.parse(JSON.stringify(validCat.extras));
        state.recipe = Array.isArray(d.rc)
          ? d.rc.slice(0, MAX_FREE_RECIPE).map(r => ({ name: cleanStr(r && r[0]), unitPrice: parseNum(r && r[1], 0, 1e9), qty: parseNum(r && r[2], 0, validCat.arch === 'recipe_pct' ? 100 : 1e9), loss: parseNum(r && r[3], 0, 95) }))
          : (validCat.recipe ? JSON.parse(JSON.stringify(validCat.recipe)) : []);
        $('brandName').value = has('bn') ? cleanStr(d.bn) : validCat.brand;
        $('productName').value = has('pn') ? cleanStr(d.pn) : validCat.product;
        $('baseCost').value = has('bc') ? parseNum(d.bc, 0, 1e9) : validCat.baseCost;
        $('price').value = has('p') ? parseNum(d.p, 0, 1e9) : validCat.price;
        $('batchQty').value = has('bq') ? parseNum(d.bq, 1, 1e9) : validCat.batchQty;
        $('batchDiscount').value = has('bd') ? parseNum(d.bd, 0, 90) : validCat.batchDiscount;
        $('monthQty').value = has('mq') ? parseNum(d.mq, 1, 1e9) : validCat.monthQty;
        $('fixedMonthly').value = has('fm') ? parseNum(d.fm, 0, 1e10) : validCat.fixedMonthly;
        $('overheadDivisor').value = has('od') ? parseNum(d.od, 1, 1e9) : validCat.monthQty;
        $('serviceHours').value = state.serviceHours;
        $('wbLogTo').value = state.wbLogTo; $('wbLogBack').value = state.wbLogBack; $('wbBuyout').value = state.wbBuyout;
        $('sharedLinkBanner').classList.remove('hidden');
        renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras(); renderPreviewSection();
        calc(false); // Never overwrite recipient's localStorage automatically!
        return true;
      } catch (e) { return false; }
    }

    /* ==================== PER-NICHE STORAGE (SAFE & VALIDATED) ==================== */
    function saveToStorage(showToast) {
      const payload = {
        catId: state.catId, calcMode: state.calcMode, includeOverhead: state.includeOverhead,
        priceMode: state.priceMode, targetPct: state.targetPct,
        taxMode: state.taxMode, customTaxRate: state.customTaxRate, customTaxBase: state.customTaxBase,
        brandName: $('brandName').value, productName: $('productName').value,
        baseCost: parseNum($('baseCost').value, 0, 1e9), price: parseNum($('price').value, 0, 1e9),
        monthQty: parseNum($('monthQty').value, 1, 1e9), overheadDivisor: parseNum($('overheadDivisor').value, 1, 1e9),
        fixedMonthly: parseNum($('fixedMonthly').value, 0, 1e10), batchQty: parseNum($('batchQty').value, 1, 1e9),
        batchDiscount: parseNum($('batchDiscount').value, 0, 90),
        serviceHours: state.serviceHours, wbLogTo: state.wbLogTo, wbLogBack: state.wbLogBack, wbBuyout: state.wbBuyout,
        extras: state.extras, recipe: state.recipe, savedAt: new Date().toLocaleTimeString('ru-RU')
      };
      try {
        localStorage.setItem(storageKeyFor(state.catId), JSON.stringify(payload));
        localStorage.setItem(STORAGE_PREFIX + 'last', state.catId);
        $('saveMeta').textContent = 'Сохранено в ' + payload.savedAt;
        if (showToast) showMsg('Расчёт сохранён в вашем браузере.');
      } catch (e) {}
    }

    function loadFromStorage(forcedCatId, preserveHeading = false) {
      try {
        const targetId = forcedCatId || localStorage.getItem(STORAGE_PREFIX + 'last') || '';
        if (!targetId) return false;
        const raw = localStorage.getItem(storageKeyFor(targetId));
        if (!raw) return false;
        const d = JSON.parse(raw);
        if (!d || typeof d !== 'object') return false;
        const validCat = CATEGORIES.find(c => c.id === (forcedCatId || d.catId)) || CATEGORIES[0];
        state.catId = validCat.id;
        state.calcMode = ['unit', 'batch', 'month'].includes(d.calcMode) ? d.calcMode : (validCat.defaultMode || 'batch');
        state.priceMode = ['price', 'margin', 'markup'].includes(d.priceMode) ? d.priceMode : 'price';
        state.targetPct = d.targetPct !== undefined ? parseNum(d.targetPct, 0, 5000) : 35;
        state.includeOverhead = Boolean(d.includeOverhead);
        state.taxMode = ['4','6','15','custom'].includes(String(d.taxMode)) ? String(d.taxMode) : String(validCat.tax);
        state.customTaxRate = d.customTaxRate !== undefined ? parseNum(d.customTaxRate, 0, 100) : 6;
        state.customTaxBase = d.customTaxBase === 'profit' ? 'profit' : 'revenue';
        state.serviceHours = d.serviceHours !== undefined ? parseNum(d.serviceHours, 0.25, 100) : 1.5;
        state.wbLogTo = d.wbLogTo !== undefined ? parseNum(d.wbLogTo, 0, 1e6) : 85;
        state.wbLogBack = d.wbLogBack !== undefined ? parseNum(d.wbLogBack, 0, 1e6) : 50;
        state.wbBuyout = d.wbBuyout !== undefined ? parseNum(d.wbBuyout, 5, 100) : 88;
        state.extras = sanitizeExtras(d.extras, validCat.extras);
        state.recipe = sanitizeRecipe(d.recipe, validCat.recipe);
        $('serviceHours').value = state.serviceHours;
        $('wbLogTo').value = state.wbLogTo; $('wbLogBack').value = state.wbLogBack; $('wbBuyout').value = state.wbBuyout;
        $('brandName').value = String(d.brandName || validCat.brand).slice(0, 120);
        $('productName').value = String(d.productName || validCat.product).slice(0, 140);
        $('baseCost').value = d.baseCost !== undefined ? parseNum(d.baseCost, 0, 1e9) : validCat.baseCost;
        $('price').value = d.price !== undefined ? parseNum(d.price, 0, 1e9) : validCat.price;
        $('monthQty').value = d.monthQty !== undefined ? parseNum(d.monthQty, 1, 1e9) : validCat.monthQty;
        $('overheadDivisor').value = d.overheadDivisor !== undefined ? parseNum(d.overheadDivisor, 1, 1e9) : validCat.monthQty;
        $('fixedMonthly').value = d.fixedMonthly !== undefined ? parseNum(d.fixedMonthly, 0, 1e10) : validCat.fixedMonthly;
        $('batchQty').value = d.batchQty !== undefined ? parseNum(d.batchQty, 1, 1e9) : validCat.batchQty;
        $('batchDiscount').value = d.batchDiscount !== undefined ? parseNum(d.batchDiscount, 0, 90) : validCat.batchDiscount;
        if (d.savedAt) $('saveMeta').textContent = 'Восстановлено (' + d.savedAt + ')';
        renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras(); renderPreviewSection(preserveHeading); calc(false);
        return true;
      } catch (e) { return false; }
    }

    /* ==================== PRO MODAL (NO DEAD MAILTO + ACCESSIBLE) ==================== */
    function closeModal() {
      $('payModal').classList.remove('open');
      document.body.classList.remove('modal-open');
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
    }
    function openModal(mode) {
      if (typeof window.m2Track === 'function') window.m2Track('open_pro');
      lastFocusedEl = document.activeElement;
      activeModalMode = mode === 'bundle' ? 'bundle' : 'single';
      const offer = activeModalMode === 'bundle' ? PRO_OFFERS.bundle : (PRO_OFFERS[getProKey(state.catId)] || PRO_OFFERS.craft);
      $('modalTitle').textContent = offer.title;
      $('modalFormatBadge').innerHTML = `<span class="pill">${escHtml(offer.format)}</span>`;
      $('modalDesc').textContent = activeModalMode === 'bundle'
        ? 'Полная библиотека из 5 бизнес-моделей: Крафт, Кондитерка ТТК, Маркетплейсы WB/Ozon, Услуги/час и Плёнка ПВД (%).'
        : 'Готовая система из 6–7 связанных листов: База сырья и прайс до 150 позиций, 3 способа ценообразования, КП А4 и План-Факт на 200 заказов.';
      $('modalPrice').textContent = offer.price;
      $('modalEmailText').textContent = CONTACT_EMAIL;

      const ready = SALES_OPEN;
      const payBtn = $('modalPayBtn');
      const notice = $('modalNotice');
      if ($('modalCheckoutFields')) $('modalCheckoutFields').classList.toggle('hidden', !ready);
      if ($('modalLegalRow')) $('modalLegalRow').classList.toggle('hidden', true);
      if ($('modalConsent')) $('modalConsent').checked = false;
      if (ready) {
        payBtn.textContent = 'Перейти к безопасной оплате (' + offer.price + ')';
        notice.textContent = 'Оплата 1 раз через Robokassa (карта / СБП). Чек «Мой налог» и именная ссылка придут на email.';
      } else {
        payBtn.textContent = 'Онлайн-оплата скоро откроется — скачать бесплатный Excel';
        notice.textContent = 'Сейчас идёт финальная настройка приёма платежей. Бесплатный калькулятор, Excel и PDF-смета уже полностью открыты!';
      }
      document.body.classList.add('modal-open');
      $('payModal').classList.add('open');
      $('closeModalBtn').focus();
    }

    /* ==================== EVENT WIRING (100% CSP-SAFE, ZERO INLINE HANDLERS) ==================== */
    $('addIngredientBtn').addEventListener('click', () => {
      if (state.recipe.length >= MAX_FREE_RECIPE) {
        showMsg(`В бесплатном калькуляторе до ${MAX_FREE_RECIPE} компонентов. В PRO — до 150 позиций сырья.`);
        return;
      }
      const cat = getCat();
      const isPct = cat.arch === 'recipe_pct';
      const usedPct = isPct ? state.recipe.reduce((s, r) => s + parseNum(r.qty, 0, 100), 0) : 0;
      const defaultQty = isPct ? Math.max(0, Math.round((100 - usedPct) * 10) / 10) : 50;
      state.recipe.push({ name: isPct ? 'Новая добавка' : 'Новый ингредиент', unitPrice: 200, qty: defaultQty, loss: 3 });
      renderRecipeUI(); calc(true);
    });
    $('recipeProNudgeBtn').addEventListener('click', () => openModal('single'));
    document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => { state.calcMode = b.dataset.mode; calc(true); }));
    function switchPriceMode(next) {
      if (next === state.priceMode) return;
      const cur = state.lastCalc;
      state.priceMode = next;
      if (next === 'margin') {
        const curM = cur && Number.isFinite(cur.margin) && cur.margin >= 5 && cur.margin <= 75 ? Math.round(cur.margin) : (state.catId === 'pvd' ? 22 : (state.catId === 'ecom' ? 25 : 35));
        state.targetPct = curM;
      } else if (next === 'markup') {
        const curK = cur && Number.isFinite(cur.markup) && cur.markup >= 10 && cur.markup <= 350 ? Math.round(cur.markup) : (state.catId === 'pvd' ? 55 : 120);
        state.targetPct = curK;
      }
      renderPriceModeUI();
      calc(true);
    }
    document.querySelectorAll('.price-seg-btn, .c-seg-btn').forEach(b => b.addEventListener('click', () => switchPriceMode(b.dataset.pmode)));
    const profitSliderEl = $('profitSlider');
    if (profitSliderEl) {
      const endDrag = () => { isSliderDragging = false; };
      profitSliderEl.addEventListener('pointerdown', () => { isSliderDragging = true; });
      profitSliderEl.addEventListener('pointerup', endDrag);
      profitSliderEl.addEventListener('pointercancel', endDrag);
      profitSliderEl.addEventListener('change', endDrag);
      profitSliderEl.addEventListener('input', e => {
        const val = parseNum(e.target.value, 0, 1e9);
        if (state.priceMode === 'price') {
          $('price').value = val;
        } else {
          state.targetPct = val;
          $('targetPct').value = val;
        }
        calc(true);
      });
    }
    $('baseCost').addEventListener('click', () => {
      if ($('baseCost').readOnly) {
        setDrawerOpen(true, false);
        if ($('recipeCard')) $('recipeCard').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' });
        showMsg('Сырьё считается из рецептуры — редактируйте состав ниже.');
      }
    });
    document.querySelectorAll('#quickPresets .preset-pill').forEach(btn => {
      btn.addEventListener('click', () => applyQuickPreset(btn.dataset.preset, true));
    });
    function setDrawerOpen(open, scrollToIt) {
      const dr = $('detailsDrawer');
      if (!dr) return;
      dr.classList.toggle('hidden', !open);
      if ($('toggleDetailsBtn')) $('toggleDetailsBtn').setAttribute('aria-expanded', String(open));
      if ($('toggleDetailsText')) $('toggleDetailsText').textContent = open
        ? 'Скрыть детальные настройки ▴'
        : 'Детальные настройки: статьи, рецептура, скидка ▾';
      if (open && scrollToIt) dr.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
    if ($('toggleDetailsBtn')) {
      $('toggleDetailsBtn').addEventListener('click', () => {
        const isClosed = $('detailsDrawer').classList.contains('hidden');
        setDrawerOpen(isClosed, isClosed);
      });
    }
    if ($('openDetailsFromCost')) {
      $('openDetailsFromCost').addEventListener('click', () => setDrawerOpen(true, true));
    }
    if ($('drawerExcelBtn')) {
      $('drawerExcelBtn').addEventListener('click', () => { if ($('excelBtn')) $('excelBtn').click(); });
    }
    if ($('drawerPdfBtn')) {
      $('drawerPdfBtn').addEventListener('click', () => { if ($('pdfBtn')) $('pdfBtn').click(); });
    }
    if ($('toggleMoreNiches')) {
      $('toggleMoreNiches').addEventListener('click', () => {
        const hidden = $('quickPresets').classList.toggle('hidden');
        $('toggleMoreNiches').classList.toggle('open', !hidden);
        $('toggleMoreNiches').setAttribute('aria-expanded', String(!hidden));
        $('toggleMoreNiches').textContent = hidden ? '+ Ещё 6' : 'Свернуть ▴';
      });
    }
    $('vasyaTipToggle').addEventListener('click', () => {
      const hidden = $('vasyaTip').classList.toggle('hidden');
      $('vasyaTipToggle').setAttribute('aria-expanded', String(!hidden));
    });
    $('targetPct').addEventListener('input', e => { state.targetPct = parseNum(e.target.value, 0, 5000); calc(true); });
    $('includeOverhead').addEventListener('change', e => { if (state.calcMode !== 'month') { state.includeOverhead = e.target.checked; calc(true); } });
    document.querySelectorAll('.tax-btn').forEach(b => b.addEventListener('click', () => { state.taxMode = b.dataset.tax; renderTaxUI(); calc(true); }));
    $('customTaxRate').addEventListener('input', e => { state.customTaxRate = parseNum(e.target.value, 0, 100); calc(true); });
    $('customTaxBase').addEventListener('change', e => { state.customTaxBase = e.target.value; calc(true); });
    ['baseCost', 'price', 'monthQty', 'overheadDivisor', 'fixedMonthly', 'batchQty', 'batchDiscount', 'brandName', 'productName', 'serviceHours', 'wbLogTo', 'wbLogBack', 'wbBuyout'].forEach(id => $(id).addEventListener('input', () => calc(true)));
    if ($('goalNetInput')) {
      try {
        const savedGoal = localStorage.getItem('marzha2_goal_net');
        if (savedGoal !== null && /^\d+$/.test(savedGoal)) $('goalNetInput').value = savedGoal;
      } catch (e) {}
      $('goalNetInput').addEventListener('input', () => {
        try { localStorage.setItem('marzha2_goal_net', String(Math.round(parseNum($('goalNetInput').value, 0, 1e9)))); } catch (e) {}
        calc(false);
      });
    }

    $('excelBtn').addEventListener('click', exportStyledExcel);
    $('pdfBtn').addEventListener('click', openPdfModal);
    $('saveBtn').addEventListener('click', () => { state.isSharedView = false; $('sharedLinkBanner').classList.add('hidden'); saveToStorage(true); });
    $('shareBtn').addEventListener('click', async () => {
      const shareUrl = window.location.origin + window.location.pathname + buildShareHash();
      if (shareUrl.length > 2048) { showMsg('Слишком длинный расчёт для ссылки — используйте выгрузку Excel.'); return; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(shareUrl);
        else throw new Error('fallback');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = shareUrl; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
      }
      showMsg('Приватная ссылка скопирована — цифры зашиты в ссылку и не уходят на сервер.');
    });
    $('saveSharedBtn').addEventListener('click', () => {
      state.isSharedView = false;
      $('sharedLinkBanner').classList.add('hidden');
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
      saveToStorage(true);
    });
    $('exitSharedBtn').addEventListener('click', () => {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
      selectCategory(state.catId, false, true);
    });
    $('closePostExportBtn').addEventListener('click', () => {
      $('postExportCard').classList.add('hidden');
      try { sessionStorage.setItem('marzha2_hide_bridge', '1'); } catch (e) {}
    });
    $('postExportPreviewBtn').addEventListener('click', () => {
      $('pro-preview').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
    });
    $('postExportProBtn').addEventListener('click', () => openModal('single'));
    $('copyBtn').addEventListener('click', async () => {
      const txt = [
        `Маржа 2.0 — ${$('brandName').value} (${$('productName').value})`,
        `${$('summaryTitle').textContent}`,
        `${$('lblRevenue').textContent}: ${$('kpiRevenue').textContent}`,
        `${$('lblCost').textContent}: ${$('kpiScaleCost').textContent}`,
        `${$('lblTax').textContent}: ${$('kpiTax').textContent}`,
        `${$('lblProfit').textContent}: ${$('kpiProfit').textContent}`,
        `Маржа: ${$('kpiMargin').textContent} | Наценка: ${$('kpiMarkup').textContent}`
      ].join('\n');
      try { await navigator.clipboard.writeText(txt); showMsg('Расчёт скопирован в буфер обмена.'); }
      catch { showMsg('Не удалось скопировать автоматически.'); }
    });
    $('resetBtn').addEventListener('click', () => {
      try { localStorage.removeItem(storageKeyFor(state.catId)); } catch (e) {}
      selectCategory(state.catId, false, false);
      showMsg('Сброшено к значениям по умолчанию.');
    });

    // Modal triggers (CSP-safe data-modal attributes!)
    $('openProModalBtn').addEventListener('click', () => openModal('single'));
    document.querySelectorAll('[data-modal]').forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.dataset.modal));
    });
    $('closeModalBtn').addEventListener('click', closeModal);
    $('payModal').addEventListener('click', e => { if (e.target === $('payModal')) closeModal(); });
    $('copyEmailBtn').addEventListener('click', async () => {
      const btn = $('copyEmailBtn');
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
        } else {
          throw new Error('fallback');
        }
      } catch {
        const ta = document.createElement('textarea');
        ta.value = CONTACT_EMAIL; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
      }
      btn.textContent = '✓ Скопировано!';
      setTimeout(() => { btn.textContent = 'Скопировать email'; }, 2200);
    });
    $('modalPayBtn').addEventListener('click', async () => {
      if (!SALES_OPEN) {
        closeModal();
        exportStyledExcel();
        return;
      }
      const sku = activeModalMode === 'bundle' ? 'bundle' : getProKey(state.catId);
      const emailEl = $('modalBuyerEmail');
      const consentEl = $('modalConsent');
      const notice = $('modalNotice');
      const btn = $('modalPayBtn');
      const email = emailEl ? emailEl.value.trim() : '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        notice.textContent = 'Введите корректный email — туда придёт именная таблица и чек.';
        if (emailEl) emailEl.focus();
        return;
      }
      if (!consentEl || !consentEl.checked) {
        notice.textContent = 'Поставьте галочку согласия с Офертой и Политикой ПДн.';
        return;
      }
      const prevText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Переходим к Robokassa...';
      try {
        const fd = new FormData();
        fd.append('sku', sku);
        fd.append('email', email);
        fd.append('consent', '1');
        const res = await fetch('/api/create-payment.php', { method: 'POST', body: fd });
        const data = await res.json();
        if (data && data.ok && data.pay_url) {
          window.location.href = data.pay_url;
        } else {
          notice.textContent = (data && data.message) || 'Не удалось создать платёж. Напишите на ' + CONTACT_EMAIL;
          btn.disabled = false;
          btn.textContent = prevText;
        }
      } catch (e) {
        notice.textContent = 'Ошибка соединения. Попробуйте ещё раз или напишите на ' + CONTACT_EMAIL;
        btn.disabled = false;
        btn.textContent = prevText;
      }
    });

    // PDF Modal wiring
    $('closePdfModalBtn').addEventListener('click', closePdfModal);
    $('pdfModal').addEventListener('click', e => { if (e.target === $('pdfModal')) closePdfModal(); });
    $('addPdfItemBtn').addEventListener('click', () => {
      if (pdfExtraItems.length < 2) {
        pdfExtraItems.push({ name: pdfExtraItems.length === 0 ? 'Подарочная упаковка' : 'Доставка заказа', qty: 1, price: 500 });
        renderPdfEditorItems();
        renderA4Preview();
      }
    });
    ['pdfSeller', 'pdfPhone', 'pdfClient', 'pdfNum', 'pdfTerms'].forEach(id => $(id).addEventListener('input', renderA4Preview));
    $('printPdfBtn').addEventListener('click', printA4Pdf);
    $('pdfGoProBtn').addEventListener('click', () => { closePdfModal(); openModal('single'); });

    // Large Interactive PRO Showcase + Fullscreen Lightbox (100% CSP-safe)
    const shotCards = Array.from(document.querySelectorAll('#proShotsGrid .pro-tab-btn'));
    let activeShotIdx = 0;
    function selectStageShot(idx) {
      if (!shotCards.length) return;
      activeShotIdx = (idx + shotCards.length) % shotCards.length;
      const card = shotCards[activeShotIdx];
      shotCards.forEach((b, i) => {
        const on = i === activeShotIdx;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      if ($('proStageImg')) {
        $('proStageImg').src = card.dataset.src;
        $('proStageImg').alt = card.dataset.title || '';
      }
      if ($('proStageTitle')) $('proStageTitle').textContent = card.dataset.title || '';
      if ($('proStageDesc')) $('proStageDesc').textContent = card.dataset.desc || '';
    }
    window._m2SelectShot = selectStageShot;

    function showShot(idx) {
      selectStageShot(idx);
      const card = shotCards[activeShotIdx];
      $('lbImg').src = card.dataset.src;
      $('lbImg').alt = card.dataset.title || '';
      $('lbTitle').textContent = card.dataset.title || '';
      $('lbDesc').textContent = card.dataset.desc || '';
      $('lbCount').textContent = `${activeShotIdx + 1} / ${shotCards.length}`;
      $('imgLightbox').classList.add('open');
      document.body.classList.add('modal-open');
    }
    function closeLightbox() {
      $('imgLightbox').classList.remove('open');
      document.body.classList.remove('modal-open');
    }
    shotCards.forEach((c, idx) => c.addEventListener('click', () => selectStageShot(idx)));
    if ($('proStageViewer')) $('proStageViewer').addEventListener('click', () => showShot(activeShotIdx));
    if ($('lbCloseBtn')) $('lbCloseBtn').addEventListener('click', closeLightbox);
    if ($('lbPrevBtn')) $('lbPrevBtn').addEventListener('click', () => showShot(activeShotIdx - 1));
    if ($('lbNextBtn')) $('lbNextBtn').addEventListener('click', () => showShot(activeShotIdx + 1));
    if ($('imgLightbox')) $('imgLightbox').addEventListener('click', e => { if (e.target === $('imgLightbox')) closeLightbox(); });
    if ($('lbGoProBtn')) $('lbGoProBtn').addEventListener('click', () => { closeLightbox(); openModal('single'); });

    document.addEventListener('keydown', e => {
      if ($('imgLightbox') && $('imgLightbox').classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showShot(activeShotIdx - 1);
        else if (e.key === 'ArrowRight') showShot(activeShotIdx + 1);
        return;
      }
      if (e.key === 'Escape') {
        if ($('pdfModal').classList.contains('open')) closePdfModal();
        else if ($('payModal').classList.contains('open')) closeModal();
      }
    });

    $('mobGoSummaryBtn').addEventListener('click', () => {
      $('summaryCard').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    });

    // Mobile bar visibility observer (hides when #summaryCard is already in view!)
    if ('IntersectionObserver' in window) {
      const sumObs = new IntersectionObserver(entries => {
        entries.forEach(en => {
          $('mobKpiBar').classList.toggle('hidden-bar', en.isIntersecting);
        });
      }, { threshold: 0.22 });
      sumObs.observe($('summaryCard'));

      // Scroll reveal for sections below calculator
      const revObs = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            revObs.unobserve(en.target);
          }
        });
      }, { threshold: 0.08 });
      document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    }

    // Initialization: #calc=v1 share link -> ?preset= / data-default-preset -> ?niche= -> body[data-default-niche] -> clean homepage craft
    const qp = new URLSearchParams(window.location.search);
    const urlNiche = qp.get('niche');
    const urlPreset = qp.get('preset');
    const pageNiche = (document.body && document.body.dataset && document.body.dataset.defaultNiche) || '';
    const pagePreset = (document.body && document.body.dataset && document.body.dataset.defaultPreset) || '';
    if (loadFromShareHash()) {
      // Opened via private share link (#calc=v1....)
    } else if (urlPreset && QUICK_PRESETS[urlPreset]) {
      applyQuickPreset(urlPreset, false, false);
    } else if (pagePreset && QUICK_PRESETS[pagePreset]) {
      applyQuickPreset(pagePreset, false, true);
    } else if (urlNiche && CATEGORIES.some(c => c.id === urlNiche)) {
      selectCategory(urlNiche, false, true, false);
    } else if (pageNiche && CATEGORIES.some(c => c.id === pageNiche)) {
      selectCategory(pageNiche, false, true, true);
    } else {
      if (!loadFromStorage('craft', true)) selectCategory('craft', false, false, true);
      try {
        const lastId = localStorage.getItem(STORAGE_PREFIX + 'last');
        if (lastId && lastId !== 'craft' && CATEGORIES.some(c => c.id === lastId) && localStorage.getItem(storageKeyFor(lastId))) {
          const otherCat = CATEGORIES.find(c => c.id === lastId);
          $('restoreOtherText').textContent = `У вас есть сохранённый расчёт: ${otherCat.label}`;
          $('restoreOtherChip').classList.remove('hidden');
          $('restoreOtherBtn').addEventListener('click', () => {
            $('restoreOtherChip').classList.add('hidden');
            selectCategory(lastId, false, true);
          });
          $('dismissOtherBtn').addEventListener('click', () => $('restoreOtherChip').classList.add('hidden'));
        }
      } catch (e) {}
    }