const STORAGE_KEY = 'marzha2_calc_v1';
    const CONTACT_URL = 'mailto:help@marzha2.ru';   // Ссылка на Telegram / MAX / mailto перед запуском
    const CONTACT_LABEL = 'help@marzha2.ru'; // Например: @marzha2_support или support@marzha2.ru
    const SITE_URL = 'https://marzha2.ru/';      // Адрес сайта после привязки домена
    const SALES_OPEN = false; // Включим true после подключения Robokassa / ЮKassa

    const PRO_OFFERS = {
      craft:  { title: 'Маржа 2.0 PRO: Производство и крафт', format: '6 листов · Excel (.xlsx) + Google', price: '990 ₽', url: '#pay-craft' },
      food:   { title: 'Маржа 2.0 PRO: Кондитерка и Общепит (ТТК)', format: '7 листов с ТТК · Excel (.xlsx) + Google', price: '990 ₽', url: '#pay-food' },
      ecom:   { title: 'Маржа 2.0 PRO: Маркетплейсы WB / Ozon', format: '6 листов · Excel (.xlsx) + Google', price: '990 ₽', url: '#pay-ecom' },
      beauty: { title: 'Маржа 2.0 PRO: Услуги, время и выезд', format: '6 листов · Excel (.xlsx) + Google', price: '990 ₽', url: '#pay-beauty' },
      pvd:    { title: 'Маржа 2.0 PRO: Плёнка ПВД и смеси (%)', format: '7 листов (% и отходы) · Excel (.xlsx) + Google', price: '990 ₽', url: '#pay-pvd' },
      bundle: { title: 'Библиотека ALL-IN: все 5 бизнес-моделей', format: '5 моделей · 5 файлов Excel (.xlsx) + Google', price: '2 490 ₽', url: '#pay-bundle' }
    };

    const CATEGORIES = [
      {
        id: 'craft', label: 'Производство и крафт', short: 'Крафт (6 л.)',
        arch: 'standard', archLabel: 'Стандарт · 6 листов', unit: 'шт.',
        brand: 'Мастерская «Тепло»', product: 'Свеча соевая в стекле 200 мл',
        baseCost: 506, price: 1290, monthQty: 150, batchQty: 30, batchDiscount: 5, fixedMonthly: 38000, tax: 4,
        extras: [
          { on: true, name: 'Упаковка (коробка + наклейка)', type: 'unit', val: 55 },
          { on: true, name: 'Мелкие расходники / логистика', type: 'unit', val: 35 },
          { on: true, name: 'Эквайринг + резерв на брак', type: 'pct', val: 4 },
          { on: true, name: 'Доставка партии до ТК', type: 'order', val: 1500 },
          { on: false, name: 'Бонус менеджеру', type: 'pct', val: 5 }
        ]
      },
      {
        id: 'food', label: 'Кондитерка и Общепит', short: 'Торты / ТТК (7 л.)',
        arch: 'recipe_weight', archLabel: 'Рецептура ТТК · 7 листов', unit: 'кг / порц.',
        brand: 'Кондитерская «Ваниль»', product: 'Торт «Наполеон» (1 кг)',
        baseCost: 605, price: 2400, monthQty: 80, batchQty: 10, batchDiscount: 5, fixedMonthly: 45000, tax: 4,
        recipe: [
          { name: 'Сливки 33% (для крема)', unitPrice: 680, qty: 320, loss: 5 },
          { name: 'Масло сливочное 82,5%', unitPrice: 1150, qty: 180, loss: 3 },
          { name: 'Мука в/с + сахар + яйца', unitPrice: 220, qty: 480, loss: 8 },
          { name: 'Ваниль натуральная и декор', unitPrice: 1800, qty: 25, loss: 5 }
        ],
        extras: [
          { on: true, name: 'Коробка, подложка, лента', type: 'unit', val: 145 },
          { on: true, name: 'Работа кондитера (сдельная)', type: 'unit', val: 450 },
          { on: true, name: 'Эквайринг + списания', type: 'pct', val: 4 },
          { on: false, name: 'Доставка курьером на заказ', type: 'order', val: 800 },
          { on: false, name: 'Комиссия агрегатора', type: 'pct', val: 15 }
        ]
      },
      {
        id: 'ecom', label: 'Маркетплейсы WB / Ozon', short: 'WB / Ozon (6 л.)',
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
        id: 'beauty', label: 'Услуги, время и выезд', short: 'Услуги / Час (6 л.)',
        arch: 'standard', archLabel: 'Услуги и час · 6 листов', unit: 'усл.',
        brand: 'Студия «Aura Pro»', product: 'Комплексная процедура (1,5 ч)',
        baseCost: 194, price: 2600, monthQty: 90, batchQty: 10, batchDiscount: 5, fixedMonthly: 45000, tax: 4,
        extras: [
          { on: true, name: 'Выплата мастеру (%)', type: 'pct', val: 35 },
          { on: true, name: 'Мелкие расходники на клиента', type: 'unit', val: 50 },
          { on: true, name: 'Эквайринг + сервис записи', type: 'pct', val: 5 },
          { on: false, name: 'Выезд мастера на объект', type: 'unit', val: 400 },
          { on: false, name: 'Бонус / подарок клиенту', type: 'unit', val: 100 }
        ]
      },
      {
        id: 'pvd', label: 'Плёнка ПВД / Смеси', short: 'Плёнка ПВД (7 л.)',
        arch: 'recipe_pct', archLabel: 'Рецептура % · 7 листов', unit: 'кг',
        brand: 'ООО «ПолимерПак»', product: 'Плёнка ПВД термоусадочная 75 мкр',
        baseCost: 208, price: 330, monthQty: 15000, batchQty: 1500, batchDiscount: 3, fixedMonthly: 420000, tax: 6,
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

    /* ==================== SAFE HELPERS ==================== */
    const $ = id => document.getElementById(id);
    const fmt = n => (Number.isFinite(n) ? Math.round(n) : 0).toLocaleString('ru-RU') + ' ₽';
    function escHtml(s) {
      return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function parseNum(v, minVal = 0, maxVal = 1e12) {
      const n = Number(String(v ?? '').replace(',', '.'));
      if (!Number.isFinite(n)) return minVal;
      return Math.max(minVal, Math.min(maxVal, n));
    }
    function translitFilename(str) {
      const map = {
        а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',
        о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'
      };
      return String(str ?? '')
        .toLowerCase()
        .split('')
        .map(ch => map[ch] !== undefined ? map[ch] : ch)
        .join('')
        .replace(/[^a-z0-9_-]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 38) || 'raschet';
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
          .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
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
          if (mergeTo) {
            const [r2, c2] = mergeTo;
            merges.push(colLetter(c) + r + ':' + colLetter(c2) + r2);
            for (let rr = r; rr <= r2; rr++) {
              for (let cc = c; cc <= c2; cc++) {
                if (rr !== r || cc !== c) cells.set(rr + ':' + cc, { r: rr, c: cc, style, kind: 'empty', val: '', cached: null });
              }
            }
          }
        }
        function setHeight(r, ht) { rowHeights[r] = ht; }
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
              return `<c r="${ref}" t="inlineStr" s="${it.style}"><is><t>${escXml(it.val)}</t></is></c>`;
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

      /* Style index map:
         0: default
         1: title dark #0F172A white bold 13pt (emerald bottom accent border 2)
         2: subtitle dark #1E293B light gray 9.5pt
         3: section header #334155 white bold left (slate border 3)
         4: input header #FEF3C7 amber-dark bold center (amber border 4)
         5: formula header #334155 white bold center (slate border 3)
         6: profit/brand header #065F46 white bold center (emerald border 5)
         7: white cell left regular (soft slate border 1)
         8: white cell left bold (soft slate border 1)
         9: yellow input text left (amber border 4)
        10: yellow input RUB right (amber border 4)
        11: yellow input integer right (amber border 4)
        12: yellow input percent right (amber border 4)
        13: gray formula text left (soft slate border 1)
        14: gray formula RUB right (soft slate border 1)
        15: gray formula RUB .00 right (soft slate border 1)
        16: gray formula percent right (soft slate border 1)
        17: gray formula RUB bold right (emerald border 5)
        18: mint profit RUB right bold 10pt (emerald border 5)
        19: mint profit RUB right bold 12pt (emerald thick border 6)
        20: mint center bold text (emerald border 5)
        21: soft emerald callout left bold (emerald border 5)
        22: progress bar center bold teal (emerald border 5)
        23: white center regular (soft slate border 1)
        24: white center bold (soft slate border 1)
        25: danger/warn soft red RUB bold right (red border 7)
        26: KP banner dark #0F172A white bold 14pt (emerald thick bottom border 2)
        27: KP soft mint label left bold (emerald border 5)
        28: KP bold total emerald-bg white 12pt right (dark thick border 6)
        29: KP bold total emerald-bg white 11pt left (dark thick border 6)
        30: KP emerald section header #065F46 white bold left (emerald border 5)
        31: KP row-1 auto highlight soft mint left bold (emerald border 5)
        32: KP row-1 auto highlight soft mint center bold (emerald border 5)
        33: KP row-1 auto highlight soft mint RUB right bold (emerald border 5)
        34: KP soft slate label left bold (slate border 3)
        35: yellow input center integer (amber border 4)
      */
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
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF0F172A"/></left>
      <right style="thin"><color rgb="FF0F172A"/></right>
      <top style="thin"><color rgb="FF0F172A"/></top>
      <bottom style="medium"><color rgb="FF10B981"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF94A3B8"/></left>
      <right style="thin"><color rgb="FF94A3B8"/></right>
      <top style="thin"><color rgb="FF94A3B8"/></top>
      <bottom style="thin"><color rgb="FF94A3B8"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFE5C158"/></left>
      <right style="thin"><color rgb="FFE5C158"/></right>
      <top style="thin"><color rgb="FFE5C158"/></top>
      <bottom style="thin"><color rgb="FFE5C158"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF6EE7B7"/></left>
      <right style="thin"><color rgb="FF6EE7B7"/></right>
      <top style="thin"><color rgb="FF6EE7B7"/></top>
      <bottom style="thin"><color rgb="FF6EE7B7"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="medium"><color rgb="FF065F46"/></left>
      <right style="medium"><color rgb="FF065F46"/></right>
      <top style="medium"><color rgb="FF065F46"/></top>
      <bottom style="medium"><color rgb="FF065F46"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFFCA5A5"/></left>
      <right style="thin"><color rgb="FFFCA5A5"/></right>
      <top style="thin"><color rgb="FFFCA5A5"/></top>
      <bottom style="thin"><color rgb="FFFCA5A5"/></bottom>
      <diagonal/>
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
    <xf numFmtId="164" fontId="0" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="166" fontId="0" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="7" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="167" fontId="7" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="7" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="8" fillId="7" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="5" fillId="8" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="6" fillId="8" borderId="6" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="8" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="7" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="11" fillId="12" borderId="7" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="12" fillId="2" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="13" fillId="10" borderId="6" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="10" borderId="6" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="10" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="11" borderId="5" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="166" fontId="8" fillId="11" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="5" fillId="11" borderId="5" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="8" fillId="7" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="166" fontId="0" fillId="6" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

      function makeZip(files) {
        const localParts = [], cdParts = [];
        let offset = 0;
        for (const f of files) {
          const nb = te.encode(f.name), db = f.bytes, crc = crc32(db), sz = db.length;
          const lh = new Uint8Array(30 + nb.length), lv = new DataView(lh.buffer);
          lv.setUint32(0, 0x04034B50, true); lv.setUint16(4, 20, true);
          lv.setUint32(14, crc, true); lv.setUint32(18, sz, true); lv.setUint32(22, sz, true);
          lv.setUint16(26, nb.length, true); lh.set(nb, 30);
          localParts.push(lh, db);

          const ch = new Uint8Array(46 + nb.length), cv = new DataView(ch.buffer);
          cv.setUint32(0, 0x02014B50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
          cv.setUint32(16, crc, true); cv.setUint32(20, sz, true); cv.setUint32(24, sz, true);
          cv.setUint16(28, nb.length, true); cv.setUint32(42, offset, true);
          ch.set(nb, 46); cdParts.push(ch);
          offset += lh.length + db.length;
        }
        const cdSize = cdParts.reduce((a, b) => a + b.length, 0);
        const eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054B50, true);
        ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
        ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
        const out = new Uint8Array(offset + cdSize + 22);
        let pos = 0;
        for (const p of localParts) { out.set(p, pos); pos += p.length; }
        for (const p of cdParts) { out.set(p, pos); pos += p.length; }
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
        label: '🚀 Старт',
        html: `<table class="preview-table"><thead><tr><th>Шаг</th><th>Что сделать за 2 минуты</th></tr></thead><tbody>
          <tr><td><strong>1. Копия</strong></td><td>Сохраните оригинал про запас и работайте в своей рабочей копии</td></tr>
          <tr><td><strong>2. Настройки</strong></td><td>Укажите реквизиты, налоговый режим, общие расходы на 1 ${escHtml(cat.unit)} и цель прибыли</td></tr>
          <tr><td><strong>3. База и прайс</strong></td><td>Внесите своё сырьё${cat.arch !== 'standard' ? ', рецептуры' : ''} и цены — маржа и опт посчитаются сами</td></tr>
          <tr><td><strong>4. КП и План-Факт</strong></td><td>Выгружайте КП в PDF (А4) и ведите до 200 заказов в месяц в План-Факте</td></tr>
        </tbody></table>`
      };

      const settingsTab = {
        label: '⚙️ Настройки',
        html: `<table class="preview-table"><thead><tr><th>Блок (жёлтый ввод / мятный итог)</th><th>Пример значения</th><th>На что влияет</th></tr></thead><tbody>
          <tr><td>1. Реквизиты и контакты</td><td>${escHtml(cat.brand)} · ИНН, контакты, условия</td><td>Автоподстановка в бланк КП (PDF)</td></tr>
          <tr><td>2. Налоговый режим</td><td>НПД 4%/6%, УСН 6%/15% или Свой %</td><td>Пересчитывает налог во всей книге</td></tr>
          <tr><td>3–4. Постоянные и цель</td><td>Постоянные: ${cat.fixedMonthly.toLocaleString('ru-RU')} ₽ / мес</td><td>Участвуют в План-Факте, не мешают смете</td></tr>
          <tr><td>5. Базовые на 1 ${escHtml(cat.unit)}</td><td>Эквайринг %, резерв %, мелкие расходы / возвраты</td><td>Задаются 1 раз и подтягиваются во весь прайс</td></tr>
        </tbody></table>`
      };

      const rawLabel = cat.id === 'ecom' ? '📦 Закупка и ФФ' : (cat.id === 'beauty' ? '📦 База расходников' : '📦 База сырья');
      const rawTab = {
        label: rawLabel,
        html: isRecipePct
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Сырьё / полимер</th><th>Закупка</th><th>Вес</th><th>Цена за 1 кг</th></tr></thead><tbody>
              <tr><td>POL-01</td><td>ПВД базовый LD 153</td><td>190 000 ₽</td><td>1 000 кг</td><td><strong>190,00 ₽ / кг</strong></td></tr>
              <tr><td>POL-02</td><td>Линейный полиэтилен LLDPE</td><td>162 000 ₽</td><td>1 000 кг</td><td><strong>162,00 ₽ / кг</strong></td></tr>
              <tr><td>POL-06</td><td>Скользящая добавка</td><td>9 500 ₽</td><td>25 кг</td><td><strong>380,00 ₽ / кг</strong></td></tr>
            </tbody></table>`
          : isRecipeWeight
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Ингредиент</th><th>Закупка</th><th>Вес / объём</th><th>Цена за 1 г/мл</th></tr></thead><tbody>
              <tr><td>RAW-01</td><td>Сливки 33% натуральные</td><td>680 ₽</td><td>1 000 мл</td><td><strong>0,68 ₽ / мл</strong></td></tr>
              <tr><td>RAW-02</td><td>Масло сливочное 82,5%</td><td>1 150 ₽</td><td>1 000 г</td><td><strong>1,15 ₽ / г</strong></td></tr>
              <tr><td>RAW-03</td><td>Творожный сыр Cremette</td><td>1 680 ₽</td><td>2 000 г</td><td><strong>0,84 ₽ / г</strong></td></tr>
            </tbody></table>`
          : cat.id === 'ecom'
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Товар (SKU)</th><th>Закупка партии</th><th>Шт.</th><th>Доставка+ФФ</th><th>Итого 1 шт.</th></tr></thead><tbody>
              <tr><td>SKU-01</td><td>Органайзер для кухни складной</td><td>84 000 ₽</td><td>300</td><td>18 000 ₽</td><td><strong>340 ₽</strong></td></tr>
              <tr><td>SKU-02</td><td>Набор банок для специй (6 шт.)</td><td>72 000 ₽</td><td>200</td><td>14 000 ₽</td><td><strong>430 ₽</strong></td></tr>
              <tr><td>SKU-04</td><td>Худи оверсайз (выкуп 45%)</td><td>105 000 ₽</td><td>100</td><td>11 000 ₽</td><td><strong>1 160 ₽</strong></td></tr>
            </tbody></table>`
          : cat.id === 'beauty'
          ? `<table class="preview-table"><thead><tr><th>Артикул</th><th>Расходник / материал</th><th>Закупка</th><th>Хватает на</th><th>Цена 1 прим.</th></tr></thead><tbody>
              <tr><td>MAT-01</td><td>Одноразовый набор клиента</td><td>2 200 ₽</td><td>50 шт.</td><td><strong>44,00 ₽</strong></td></tr>
              <tr><td>MAT-02</td><td>Базовые материалы (проф.)</td><td>4 800 ₽</td><td>40 прим.</td><td><strong>120,00 ₽</strong></td></tr>
              <tr><td>MAT-05</td><td>Топливо / выезд мастера</td><td>4 000 ₽</td><td>10 выездов</td><td><strong>400,00 ₽</strong></td></tr>
            </tbody></table>`
          : `<table class="preview-table"><thead><tr><th>Артикул</th><th>Сырьё / упаковка</th><th>Закупка</th><th>Кол-во</th><th>Цена за 1 ед.</th></tr></thead><tbody>
              <tr><td>RAW-01</td><td>Воск соевый натуральный</td><td>4 500 ₽</td><td>5 000 г</td><td><strong>0,90 ₽ / г</strong></td></tr>
              <tr><td>RAW-02</td><td>Аромамасло (Франция)</td><td>3 200 ₽</td><td>500 мл</td><td><strong>6,40 ₽ / мл</strong></td></tr>
              <tr><td>RAW-03</td><td>Стакан стеклянный 200 мл</td><td>6 500 ₽</td><td>100 шт.</td><td><strong>65,00 ₽ / шт.</strong></td></tr>
            </tbody></table>`
      };

      const recipeTab = isRecipePct
        ? {
            label: '🧪 Рецептура (%)',
            html: `<table class="preview-table"><thead><tr><th>Продукция</th><th>Компонент</th><th>Доля (%)</th><th>Отход (%)</th><th>Сумма на 1 кг</th></tr></thead><tbody>
              <tr><td>Плёнка ПВД 75 мкр</td><td>ПВД базовый LD 153</td><td>72%</td><td>4%</td><td>142,50 ₽</td></tr>
              <tr><td>Плёнка ПВД 75 мкр</td><td>Линейный полиэтилен LLDPE</td><td>20%</td><td>4%</td><td>33,75 ₽</td></tr>
              <tr><td>Плёнка ПВД 75 мкр</td><td>Скользящая добавка</td><td>8%</td><td>4%</td><td>31,67 ₽</td></tr>
              <tr><td colspan="2" style="font-weight:700;color:var(--brand);">Контроль состава: OK 100%</td><td colspan="2">Автоперенос в Прайс →</td><td style="font-weight:800;color:var(--brand);">208 ₽ / кг</td></tr>
            </tbody></table>`
          }
        : {
            label: '🧪 Рецептура (ТТК)',
            html: `<table class="preview-table"><thead><tr><th>Изделие / блюдо</th><th>Ингредиент</th><th>Нетто</th><th>Потери</th><th>Брутто</th><th>Сумма (₽)</th></tr></thead><tbody>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Сливки 33% натуральные</td><td>320 мл</td><td>5%</td><td>337 мл</td><td>229 ₽</td></tr>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Масло сливочное 82,5%</td><td>180 г</td><td>3%</td><td>186 г</td><td>213 ₽</td></tr>
              <tr><td>Торт «Наполеон» (1 кг)</td><td>Мука, сахар, яйца, ваниль</td><td>505 г</td><td>8% / 5%</td><td>548 г</td><td>163 ₽</td></tr>
              <tr><td colspan="5" style="font-weight:700;color:var(--brand);">ИТОГО сырьё по ТТК (автоперенос в Прайс):</td><td style="font-weight:800;color:var(--brand);">605 ₽ / кг</td></tr>
            </tbody></table>`
          };

      const priceTab = {
        label: cat.id === 'ecom' ? '💰 Юнит-экономика' : (cat.id === 'beauty' ? '💰 Прайс услуг' : '💰 Прайс и Прибыль'),
        html: cat.id === 'ecom'
          ? `<table class="preview-table"><thead><tr><th>SKU</th><th>Цена МП</th><th>Выкуп %</th><th>Логистика</th><th>Прибыль</th><th>ROI %</th><th>Акция −15%</th></tr></thead><tbody>
              <tr><td>Органайзер для кухни</td><td>1 290 ₽</td><td>88%</td><td>103 ₽</td><td style="color:var(--brand);font-weight:700;">Авто (мятный)</td><td>Авто %</td><td>Светофор</td></tr>
              <tr><td>Худи оверсайз</td><td>2 990 ₽</td><td>45%</td><td>306 ₽</td><td style="color:var(--brand);font-weight:700;">Авто (мятный)</td><td>Авто %</td><td>Риск убытка!</td></tr>
            </tbody></table>`
          : cat.id === 'beauty'
          ? `<table class="preview-table"><thead><tr><th>Услуга</th><th>Время</th><th>% мастеру</th><th>Цена</th><th>Прибыль</th><th>Прибыль в час</th><th>Абонемент −20%</th></tr></thead><tbody>
              <tr><td>Комплексная процедура</td><td>1,5 ч</td><td>35%</td><td>2 600 ₽</td><td style="color:var(--brand);font-weight:700;">Авто (мятный)</td><td>Авто ₽/ч</td><td>Светофор</td></tr>
              <tr><td>Выездная работа мастера</td><td>2,5 ч</td><td>40%</td><td>5 500 ₽</td><td style="color:var(--brand);font-weight:700;">Авто (мятный)</td><td>Авто ₽/ч</td><td>Светофор</td></tr>
            </tbody></table>`
          : `<table class="preview-table"><thead><tr><th>Позиция</th><th>${cat.arch === 'standard' ? 'Сырьё / работа' : 'Сырьё из рец.'}</th><th>Доп. / передел</th><th>Цена</th><th>Себест.</th><th>Прибыль</th><th>Опт −20%</th></tr></thead><tbody>
              <tr><td>${escHtml(cat.product)}</td><td>${cat.baseCost} ₽</td><td>Авто / ввод</td><td>${cat.price.toLocaleString('ru-RU')} ₽</td><td>Авто + Настройки</td><td style="color:var(--brand);font-weight:700;">Авто (мятный)</td><td>Светофор</td></tr>
            </tbody></table>`
      };

      const kpTab = {
        label: '📄 КП и Смета (PDF)',
        html: `<table class="preview-table"><thead><tr><th>Зона печати А4 (клиенту)</th><th>Скрытый блок справа (только вам)</th></tr></thead><tbody>
          <tr><td>Выбор масштаба: <strong>На 1 ${escHtml(cat.unit)} / На партию / На месяц</strong></td><td>Реальная себестоимость и налог по смете</td></tr>
          <tr><td>До 10 позиций из прайса, скидка клиента, реквизиты, ИТОГО К ОПЛАТЕ</td><td><strong>Чистая прибыль по КП</strong> и маржа %</td></tr>
          <tr><td>Готовая область печати А4 в PDF</td><td>% покрытия аренды месяца этой сделкой</td></tr>
        </tbody></table>`
      };

      const pfTab = {
        label: '📊 План-Факт (200 строк)',
        html: `<table class="preview-table"><thead><tr><th>Блок листа</th><th>Что показывает автоматически</th></tr></thead><tbody>
          <tr><td>Верхний дашборд (4 блока)</td><td>Цель на руки · Деньги за месяц (минус аренда) · Продажи и чек · Прогресс-бар</td></tr>
          <tr><td>Журнал на 200 заказов</td><td>Выбираете позицию и кол-во — цена, себестоимость, налог и прибыль считаются сами</td></tr>
          <tr><td>Сводка справа</td><td>Статусы заказов и ТОП-5 самых прибыльных позиций месяца</td></tr>
        </tbody></table>`
      };

      return cat.arch === 'standard'
        ? [startTab, settingsTab, rawTab, priceTab, kpTab, pfTab]
        : [startTab, settingsTab, rawTab, recipeTab, priceTab, kpTab, pfTab];
    }

    /* ==================== STATE & RENDER ==================== */
    let state = {
      catId: 'craft', calcMode: 'batch', includeOverhead: false,
      taxMode: '4', customTaxRate: 6, customTaxBase: 'revenue',
      extras: JSON.parse(JSON.stringify(CATEGORIES[0].extras)),
      recipe: [], activePreviewTab: 3
    };
    let activeModalMode = 'single';

    function getCat() { return CATEGORIES.find(c => c.id === state.catId) || CATEGORIES[0]; }
    function showMsg(t) {
      $('msg').textContent = t;
      clearTimeout(showMsg._t);
      showMsg._t = setTimeout(() => { $('msg').textContent = ''; }, 3800);
    }

    function renderCats() {
      const el = $('cats');
      el.innerHTML = '';
      CATEGORIES.forEach(c => {
        const b = document.createElement('button');
        b.type = 'button';
        const isRec = c.arch !== 'standard';
        b.className = 'cat-btn' + (c.id === state.catId ? ' active' : '');
        b.innerHTML = `<span>${escHtml(c.label)}</span><span class="cat-tag">${isRec ? '7 листов · Рецептура' : '6 листов · Стандарт'}</span>`;
        b.onclick = () => selectCategory(c.id, true);
        el.appendChild(b);
      });
      renderPricingChips();
    }

    function renderPricingChips() {
      const box = $('pricingNicheChips');
      box.innerHTML = '';
      CATEGORIES.forEach(c => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'niche-chip' + (c.id === state.catId ? ' active' : '');
        chip.textContent = c.short;
        chip.onclick = () => selectCategory(c.id, true);
        box.appendChild(chip);
      });

      const cat = getCat();
      const offer = PRO_OFFERS[cat.id] || PRO_OFFERS.craft;
      const isRec = cat.arch !== 'standard';

      $('archBadge').textContent = cat.archLabel;
      $('proBadge').textContent = 'PRO · ' + offer.format;
      $('proTitle').textContent = offer.title;
      $('proPrice').textContent = offer.price;

      const bullets = isRec
        ? [
            '<strong>Автосвязь сырья и рецептур:</strong> поменяли цену 1 компонента — пересчитался весь прайс',
            '<strong>Лист «Рецептура»</strong>: учёт потерь/отходов + контроль состава 100%',
            'Бланк КП в PDF (10 позиций) + План-Факт на 200 заказов',
            '<strong>Готовый Excel (.xlsx)</strong> — открывается и в Google Таблицах'
          ]
        : [
            cat.id === 'ecom'
              ? '<strong>Движок WB / Ozon:</strong> % выкупа, обратная логистика, ДРР, ROI и акции −15%'
              : cat.id === 'beauty'
              ? '<strong>Движок услуг:</strong> % мастеру, выезд, длительность и прибыль в час (₽/ч)'
              : '<strong>База сырья + прайс до 50+ позиций</strong> со светофором маржи и оптом −10/−20/−30%',
            'Бланк КП в PDF с реквизитами + скрытый блок прибыли',
            'План-Факт на 200 заказов + лист «Старт за 5 шагов» + защита формул',
            '<strong>Готовый Excel (.xlsx)</strong> — открывается и в Google Таблицах'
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
      state.recipe.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'recipe-row';
        row.innerHTML = `
          <div class="r-name-wrap">
            <span class="recipe-field-label">Компонент</span>
            <input type="text" class="r-name" value="${escHtml(item.name)}" data-ri="${idx}" data-rk="name" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblP)}</span>
            <input type="number" inputmode="decimal" min="0" step="1" value="${item.unitPrice}" data-ri="${idx}" data-rk="unitPrice" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblA)}</span>
            <input type="number" inputmode="decimal" min="0" step="1" value="${item.qty}" data-ri="${idx}" data-rk="qty" />
          </div>
          <div>
            <span class="recipe-field-label">${escHtml(lblL)}</span>
            <input type="number" inputmode="decimal" min="0" max="95" step="0.5" value="${item.loss}" data-ri="${idx}" data-rk="loss" />
          </div>
          <div class="r-foot-wrap">
            <div class="recipe-sum tnum" id="rsum_${idx}">0 ₽</div>
            <button type="button" class="del-btn" data-rdel="${idx}" title="Удалить компонент">×</button>
          </div>
        `;
        list.appendChild(row);
      });

      list.querySelectorAll('input').forEach(el => {
        el.addEventListener('input', e => {
          const i = Number(e.target.dataset.ri), k = e.target.dataset.rk;
          if (!state.recipe[i]) return;
          if (k === 'name') state.recipe[i][k] = e.target.value;
          else if (k === 'loss') state.recipe[i][k] = parseNum(e.target.value, 0, 95);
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
      $('baseCost').value = Math.round(total);
      return total;
    }

    function renderModeUI() {
      const cat = getCat();
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === state.calcMode));
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      $('fieldBatchQty').classList.toggle('hidden', !isBatch);
      $('fieldBatchDiscount').classList.toggle('hidden', !isBatch);
      $('fieldMonthQty').classList.toggle('hidden', !isMonth);
      $('coreFieldsGrid').className = isMonth ? 'row3' : 'row2';
      $('lblPrice').textContent = `Цена для клиента (₽ / ${cat.unit})`;
      $('lblBatchQty').textContent = `Количество в партии (${cat.unit})`;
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
        $('modeHint').textContent = `Чистый расчёт себестоимости и маржи 1 ${cat.unit} (разовые расходы «на партию» здесь не списываются на 1 ед.).`;
        $('extraModePill').textContent = `На 1 ${cat.unit}`; $('extraColHead').textContent = `На 1 ${cat.unit}`;
        $('summaryTitle').textContent = `Итоги расчёта: 1 ${cat.unit}`;
        $('lblProfit').textContent = `Чистая прибыль с 1 ${cat.unit}`;
        $('lblCost').textContent = overheadOn ? `Полная себест. 1 ${cat.unit}` : `Прямая себест. 1 ${cat.unit}`;
        $('lblRevenue').textContent = `Цена продажи 1 ${cat.unit}`;
        $('lblUnitCost').textContent = 'Сырьё + допрасходы'; $('lblTax').textContent = `Налог с 1 ${cat.unit}`;
      } else if (isBatch) {
        const bq = parseNum($('batchQty').value, 1, 1e9);
        $('modeHint').textContent = 'Составляете смету или КП на конкретный заказ — никаких лишних полей про план на месяц.';
        $('extraModePill').textContent = `Партия: ${bq} ${cat.unit}`; $('extraColHead').textContent = 'На партию';
        $('summaryTitle').textContent = `Смета: ${bq} ${cat.unit}`;
        $('lblProfit').textContent = `Чистая прибыль с партии (${bq} ${cat.unit})`;
        $('lblCost').textContent = overheadOn ? 'Полная себест. партии' : 'Расходы на партию';
        $('lblRevenue').textContent = 'Сумма сметы (клиенту)';
        $('lblUnitCost').textContent = `Себестоимость 1 ${cat.unit}`; $('lblTax').textContent = 'Налог по партии';
      } else {
        const mq = parseNum($('monthQty').value, 1, 1e9);
        $('modeHint').textContent = 'Финансовое планирование на месяц: объём продаж, аренда, реклама и точка окупаемости.';
        $('extraModePill').textContent = `План: ${mq} ${cat.unit}/мес`; $('extraColHead').textContent = 'В месяц';
        $('summaryTitle').textContent = `План на месяц: ${mq} ${cat.unit}`;
        $('lblProfit').textContent = 'Чистая прибыль в месяц';
        $('lblCost').textContent = 'Все расходы в месяц';
        $('lblRevenue').textContent = 'Выручка в месяц';
        $('lblUnitCost').textContent = `Полная себест. 1 ${cat.unit}`; $('lblTax').textContent = 'Налог в месяц';
      }
    }

    function renderExtras() {
      const cat = getCat(), list = $('extraList');
      list.innerHTML = '';
      state.extras.forEach((ex, i) => {
        const row = document.createElement('div');
        row.className = 'extra-item' + (ex.on ? '' : ' off');
        row.id = 'exrow_' + i;
        row.innerHTML = `
          <input type="checkbox" class="e-chk" ${ex.on ? 'checked' : ''} data-i="${i}" data-k="on" />
          <input type="text" class="e-name" value="${escHtml(ex.name)}" data-i="${i}" data-k="name" />
          <select class="e-type" data-i="${i}" data-k="type">
            <option value="unit" ${ex.type === 'unit' ? 'selected' : ''}>₽ на 1 ${escHtml(cat.unit)}</option>
            <option value="pct" ${ex.type === 'pct' ? 'selected' : ''}>% от цены</option>
            <option value="order" ${ex.type === 'order' ? 'selected' : ''}>₽ на партию / разово</option>
          </select>
          <input type="number" class="e-val" inputmode="decimal" min="0" step="0.1" value="${ex.val}" data-i="${i}" data-k="val" />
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
    }

    function renderPreviewSection() {
      const cat = getCat(), sheets = getPreviewSheets(cat.id);
      if (state.activePreviewTab >= sheets.length) state.activePreviewTab = 0;
      $('previewHeading').textContent = `Загляните внутрь PRO-таблицы: ${cat.label}`;
      $('previewFormatPill').textContent = cat.archLabel + ' · Excel + Google';
      const tabsEl = $('previewTabs');
      tabsEl.innerHTML = '';
      sheets.forEach((sh, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn' + (idx === state.activePreviewTab ? ' active' : '');
        btn.textContent = sh.label;
        btn.onclick = () => { state.activePreviewTab = idx; renderPreviewSection(); };
        tabsEl.appendChild(btn);
      });
      $('previewContent').innerHTML = sheets[state.activePreviewTab].html;
    }

    function selectCategory(id, shouldSave) {
      const c = CATEGORIES.find(x => x.id === id) || CATEGORIES[0];
      state.catId = c.id; state.taxMode = String(c.tax);
      state.extras = JSON.parse(JSON.stringify(c.extras));
      state.recipe = c.recipe ? JSON.parse(JSON.stringify(c.recipe)) : [];
      state.activePreviewTab = c.arch === 'standard' ? 3 : 4;
      $('brandName').value = c.brand; $('productName').value = c.product;
      $('baseCost').value = c.baseCost; $('price').value = c.price;
      $('monthQty').value = c.monthQty; $('overheadDivisor').value = c.monthQty;
      $('batchQty').value = c.batchQty; $('batchDiscount').value = c.batchDiscount;
      $('fixedMonthly').value = c.fixedMonthly;
      renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras(); renderPreviewSection();
      calc(shouldSave !== false);
    }

    /* ==================== CORE CALCULATION ENGINE ==================== */
    function computeTax(rev, cost) {
      const customRate = parseNum(state.customTaxRate, 0, 100) / 100;
      if (state.taxMode === '4') return rev * 0.04;
      if (state.taxMode === '6') return rev * 0.06;
      if (state.taxMode === '15') return Math.max(0, rev - cost) * 0.15;
      return state.customTaxBase === 'profit' ? Math.max(0, rev - cost) * customRate : rev * customRate;
    }

    function calc(shouldSave) {
      renderModeUI();
      const cat = getCat();
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      const baseCost = calcRecipeCost();
      const basePrice = parseNum($('price').value, 0, 1e9);
      const batchQty = parseNum($('batchQty').value, 1, 1e9);
      const batchDiscount = parseNum($('batchDiscount').value, 0, 90);
      const monthQty = parseNum($('monthQty').value, 1, 1e9);
      const fixedMonthly = parseNum($('fixedMonthly').value, 0, 1e10);
      const overheadDivisor = isMonth ? monthQty : parseNum($('overheadDivisor').value, 1, 1e9);
      const overheadOn = isMonth || state.includeOverhead;
      const scaleQty = isUnit ? 1 : (isBatch ? batchQty : monthQty);
      const effPrice = isBatch ? basePrice * (1 - batchDiscount / 100) : basePrice;

      let nonPctVarPerUnit = baseCost;
      let pctSumRate = 0;
      let orderFixedTotal = 0;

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
        if (ex.type === 'unit') {
          rowScaleSum = ex.val * scaleQty;
          if (ex.on) nonPctVarPerUnit += ex.val;
        } else if (ex.type === 'pct') {
          rowScaleSum = effPrice * (ex.val / 100) * scaleQty;
          if (ex.on) pctSumRate += ex.val / 100;
        } else {
          rowScaleSum = ex.val;
          if (ex.on) orderFixedTotal += ex.val;
        }
        if (sumEl) sumEl.textContent = fmt(ex.on ? rowScaleSum : 0);
      });

      const overheadPerUnit = overheadOn ? (fixedMonthly / overheadDivisor) : 0;
      const overheadForScale = overheadOn ? (isMonth ? fixedMonthly : overheadPerUnit * scaleQty) : 0;
      $('overheadSummary').innerHTML = isMonth
        ? `Аренда и постоянные в месяц: <strong>${fmt(fixedMonthly)}</strong> (это <strong>${fmt(overheadPerUnit)}</strong> на 1 ${escHtml(cat.unit)} при плане ${monthQty})`
        : `В себестоимость добавится: <strong>${fmt(overheadPerUnit)}</strong> на 1 ${escHtml(cat.unit)}${isBatch ? ` (итого <strong>${fmt(overheadForScale)}</strong> на партию)` : ''}`;

      const scaleRevenue = effPrice * scaleQty;
      const pctCostTotal = scaleRevenue * pctSumRate;
      const fixedPlusNonPct = nonPctVarPerUnit * scaleQty + orderFixedTotal + overheadForScale;
      const scaleCost = fixedPlusNonPct + pctCostTotal;
      const unitCost = scaleCost / scaleQty;

      let taxOnRevenueRate = 0;
      if (state.taxMode === '4') taxOnRevenueRate = 0.04;
      else if (state.taxMode === '6') taxOnRevenueRate = 0.06;
      else if (state.taxMode === 'custom' && state.customTaxBase === 'revenue') taxOnRevenueRate = parseNum(state.customTaxRate, 0, 100) / 100;

      const tax = computeTax(scaleRevenue, scaleCost);
      const profit = scaleRevenue - scaleCost - tax;
      const profitPerUnit = profit / scaleQty;
      const margin = scaleRevenue > 0 ? (profit / scaleRevenue) * 100 : 0;
      const markup = scaleCost > 0 ? ((scaleRevenue - scaleCost) / scaleCost) * 100 : 0;

      $('kpiProfit').textContent = fmt(profit);
      const pBox = $('kpiProfitBox');
      pBox.classList.toggle('neg', profit < 0);
      $('profitStatusChip').textContent = profit < 0 ? 'Убыток!' : (margin >= 25 ? 'Здоровая маржа' : (margin >= 12 ? 'Средняя маржа' : 'Низкая маржа'));

      $('kpiScaleCost').textContent = fmt(scaleCost);
      $('kpiRevenue').textContent = fmt(scaleRevenue);
      $('kpiUnitCost').textContent = fmt(unitCost);
      $('kpiTax').textContent = fmt(tax);
      $('kpiMargin').textContent = margin.toFixed(1) + '%';
      $('kpiMarkup').textContent = markup.toFixed(1) + '%';

      // Visual structure bar
      if (scaleRevenue > 0) {
        const pCost = Math.max(0, Math.min(100, (scaleCost / scaleRevenue) * 100));
        const pTax = Math.max(0, Math.min(100 - pCost, (tax / scaleRevenue) * 100));
        const pProf = Math.max(0, 100 - pCost - pTax);
        $('barCost').style.width = pCost.toFixed(1) + '%';
        $('barTax').style.width = pTax.toFixed(1) + '%';
        $('barProf').style.width = pProf.toFixed(1) + '%';
        $('pctCost').textContent = pCost.toFixed(0) + '%';
        $('pctTax').textContent = pTax.toFixed(0) + '%';
        $('pctProf').textContent = Math.max(0, margin).toFixed(0) + '%';
      } else {
        $('barCost').style.width = '0%'; $('barTax').style.width = '0%'; $('barProf').style.width = '0%';
        $('pctCost').textContent = '0%'; $('pctTax').textContent = '0%'; $('pctProf').textContent = '0%';
      }

      if (overheadOn && fixedMonthly > 0) {
        const contribPerUnit = effPrice * (1 - pctSumRate - taxOnRevenueRate) - nonPctVarPerUnit;
        const bep = contribPerUnit > 0 ? Math.ceil(fixedMonthly / contribPerUnit) : 0;
        $('lblBottomMetric').textContent = 'Продаж в месяц, чтобы окупить аренду:';
        $('kpiBottomMetric').textContent = contribPerUnit > 0 ? bep.toLocaleString('ru-RU') + ' ' + cat.unit : 'Цена ниже себестоимости';
      } else if (isBatch) {
        $('lblBottomMetric').textContent = `Чистая прибыль с 1 ${cat.unit} в партии:`;
        $('kpiBottomMetric').textContent = fmt(profitPerUnit);
      } else {
        $('lblBottomMetric').textContent = 'Чистая прибыль с 10 таких продаж:';
        $('kpiBottomMetric').textContent = fmt(profit * 10);
      }

      // Honest price check & stress-test
      const denomUnit = 1 - pctSumRate - taxOnRevenueRate;
      const minEffUnitPrice = denomUnit > 0 ? (fixedPlusNonPct / scaleQty) / denomUnit : 0;
      const revDisc10 = scaleRevenue * 0.9;
      const costDisc10 = fixedPlusNonPct + revDisc10 * pctSumRate;
      const profDisc10 = revDisc10 - costDisc10 - computeTax(revDisc10, costDisc10);

      const costRawUp10 = scaleCost + baseCost * 0.1 * scaleQty;
      const profRawUp10 = scaleRevenue - costRawUp10 - computeTax(scaleRevenue, costRawUp10);

      $('hooks').innerHTML = basePrice > 0 && denomUnit > 0 ? `
        <strong>Быстрая проверка вашей цены</strong>
        <p>• Красная цена (точка нуля): <b>${fmt(minEffUnitPrice)}</b> за 1 ${escHtml(cat.unit)} — ниже вы работаете в минус.</p>
        <p>• Если сырьё вырастет на 10%: прибыль <b>${fmt(profRawUp10)}</b> (вместо ${fmt(profit)}).</p>
        <p>• Если дадите доп. скидку −10%: прибыль <b>${fmt(profDisc10)}</b> (с пересчётом % комиссий).</p>
      ` : '';

      if (shouldSave) saveToStorage(false);
    }

    /* ==================== PREMIUM 3/4-TAB FREE EXCEL EXPORT ==================== */
    function exportStyledExcel() {
      const cat = getCat();
      const isUnit = state.calcMode === 'unit', isBatch = state.calcMode === 'batch', isMonth = state.calcMode === 'month';
      const hasRecipe = cat.arch !== 'standard' && state.recipe.length > 0;
      const isPctRec = cat.arch === 'recipe_pct';

      const baseCost = Math.round(calcRecipeCost() * 100) / 100;
      const basePrice = parseNum($('price').value, 0, 1e9);
      const batchQty = parseNum($('batchQty').value, 1, 1e9);
      const batchDiscount = parseNum($('batchDiscount').value, 0, 90);
      const monthQty = parseNum($('monthQty').value, 1, 1e9);
      const fixedMonthly = parseNum($('fixedMonthly').value, 0, 1e10);
      const overheadDivisor = isMonth ? monthQty : parseNum($('overheadDivisor').value, 1, 1e9);
      const overheadOn = isMonth || state.includeOverhead;
      const scaleQty = isUnit ? 1 : (isBatch ? batchQty : monthQty);
      const effPrice = Math.round((isBatch ? basePrice * (1 - batchDiscount / 100) : basePrice) * 100) / 100;
      const scaleRevenue = Math.round(scaleQty * effPrice * 100) / 100;

      const brand = ($('brandName').value || cat.brand).trim();
      const product = ($('productName').value || cat.product).trim();
      const modeName = isUnit ? ('На 1 ' + cat.unit) : (isBatch ? `Партия (${batchQty} ${cat.unit}, скидка ${batchDiscount}%)` : `План на месяц (${monthQty} ${cat.unit})`);

      const customRate = parseNum(state.customTaxRate, 0, 100) / 100;
      let taxOnRevRate = 0;
      if (state.taxMode === '4') taxOnRevRate = 0.04;
      else if (state.taxMode === '6') taxOnRevRate = 0.06;
      else if (state.taxMode === 'custom' && state.customTaxBase === 'revenue') taxOnRevRate = customRate;

      function makeTaxExpr(revRef, costRef) {
        if (state.taxMode === '4') return `${revRef}*0.04`;
        if (state.taxMode === '6') return `${revRef}*0.06`;
        if (state.taxMode === '15') return `MAX(0,${revRef}-${costRef})*0.15`;
        return state.customTaxBase === 'profit'
          ? `MAX(0,${revRef}-${costRef})*${customRate.toFixed(4)}`
          : `${revRef}*${customRate.toFixed(4)}`;
      }
      function taxLabelText() {
        if (state.taxMode === '4') return 'Налог (НПД 4%)';
        if (state.taxMode === '6') return 'Налог (УСН 6%)';
        if (state.taxMode === '15') return 'Налог (УСН 15% с прибыли)';
        return `Налог (${state.customTaxRate}% ${state.customTaxBase === 'profit' ? 'с прибыли' : 'с выручки'})`;
      }

      const sheets = [];
      const definedNames = [];

      // Optional Recipe sheet (built first so Tab 1 links to its total cell!)
      let recTotalRow = 0;
      let recSheetXml = '';
      if (hasRecipe) {
        const sr = StyledXlsx.createSheetBuilder();
        sr.setHeight(1, 32); sr.setHeight(2, 24); sr.setHeight(3, 10); sr.setHeight(4, 28);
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
          sr.setHeight(r, 24);
          const safeLoss = Math.min(95, Math.max(0, Number(it.loss) || 0));
          const cVal = isPctRec
            ? Math.round((it.qty / 100) / (1 - safeLoss / 100) * it.unitPrice * 100) / 100
            : Math.round((it.qty / 1000) / (1 - safeLoss / 100) * it.unitPrice * 100) / 100;
          recSum += cVal; pctSum += it.qty;
          const fStr = isPctRec ? `IFERROR(C${r}/(1-D${r})*B${r},0)` : `IFERROR((C${r}/1000)/(1-D${r})*B${r},0)`;
          sr.put(r, 1, 9, 'str', it.name);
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
        sr.put(recTotalRow, 5, 19, 'formula', `SUM(E5:E${recTotalRow - 1})`, Math.round(recSum * 100) / 100);

        sr.setHeight(recTotalRow + 2, 34);
        sr.put(recTotalRow + 2, 1, 21, 'str', 'В полной PRO-системе «Маржа 2.0» (7 листов) вы ведёте единую «Базу сырья» и десятки техкарт сразу: поменяли цену 1 компонента — пересчитался весь ассортимент!', null, [recTotalRow + 2, 5]);
        recSheetXml = sr.toXml([36, 18, 16, 15, 22], { tab: 'D97706' });
      }

      /* ===== TAB 1: 💰 Расчёт и Сценарии ===== */
      const s1 = StyledXlsx.createSheetBuilder();
      s1.setHeight(1, 34); s1.setHeight(2, 24); s1.setHeight(3, 10); s1.setHeight(4, 26);
      s1.put(1, 1, 1, 'str', '  МАРЖА 2.0 — ВАШ РАСЧЁТ СЕБЕСТОИМОСТИ И СЦЕНАРИИ ПРИБЫЛИ', null, [1, 7]);
      s1.put(2, 1, 2, 'str', '  Жёлтые ячейки — меняйте цифры прямо в Excel   |   Серые — живые формулы   |   Мятные — ваша чистая прибыль', null, [2, 7]);

      // Left side: 1. Parameters
      s1.put(4, 1, 3, 'str', '1. ПАРАМЕТРЫ ВАШЕГО РАСЧЁТА', null, [4, 3]);
      [5,6,7,8,9,10,11].forEach(r => s1.setHeight(r, 23));
      s1.put(5, 1, 7, 'str', 'Компания / мастерская'); s1.put(5, 2, 9, 'str', brand, null, [5, 3]);
      s1.put(6, 1, 7, 'str', 'Товар / услуга'); s1.put(6, 2, 9, 'str', product, null, [6, 3]);
      s1.put(7, 1, 7, 'str', 'Режим расчёта'); s1.put(7, 2, 13, 'str', modeName, null, [7, 3]);
      s1.put(8, 1, 8, 'str', 'Количество в смете (' + cat.unit + ')'); s1.put(8, 2, 11, 'num', scaleQty, null, [8, 3]);
      s1.put(9, 1, 8, 'str', 'Цена продажи за 1 ' + cat.unit); s1.put(9, 2, 10, 'num', effPrice, null, [9, 3]);
      s1.put(10, 1, 8, 'str', hasRecipe ? 'Сырьё на 1 ' + cat.unit + ' (из рецептуры)' : 'Сырьё / закупка на 1 ' + cat.unit);
      if (hasRecipe) s1.put(10, 2, 14, 'formula', `'🧪 Ваша рецептура'!E${recTotalRow}`, baseCost, [10, 3]);
      else s1.put(10, 2, 10, 'num', baseCost, null, [10, 3]);
      s1.put(11, 1, 8, 'str', 'Выручка итого по смете'); s1.put(11, 2, 17, 'formula', 'B8*B9', scaleRevenue, [11, 3]);

      // Left side: 2. Expenses split cleanly into Non-Percent vs Percent-of-Price for 100% HONEST discount matrix!
      s1.setHeight(13, 26); s1.setHeight(14, 24);
      s1.put(13, 1, 3, 'str', '2. ДЕТАЛИЗАЦИЯ РАСХОДОВ', null, [13, 3]);
      s1.put(14, 1, 4, 'str', 'Статья расхода');
      s1.put(14, 2, 4, 'str', 'Ставка / 1 ед.');
      s1.put(14, 3, 5, 'str', 'Итого на объём');

      let rCur = 15;
      const nonPctRows = [];
      const pctRows = [];
      let nonPctSumVal = 0;
      let pctSumRate = 0;

      // Row 15: Direct raw material
      const baseTotal = Math.round(scaleQty * baseCost * 100) / 100;
      nonPctSumVal += baseTotal;
      nonPctRows.push(rCur);
      s1.setHeight(rCur, 23);
      s1.put(rCur, 1, 7, 'str', 'Прямое сырьё / закупка');
      s1.put(rCur, 2, 14, 'formula', 'B10', baseCost);
      s1.put(rCur, 3, 14, 'formula', `B8*B${rCur}`, baseTotal);
      rCur++;

      state.extras.forEach(ex => {
        if (!ex.on) return;
        if (ex.type === 'order' && isUnit) return;
        s1.setHeight(rCur, 23);
        s1.put(rCur, 1, 9, 'str', ex.name);
        if (ex.type === 'unit') {
          const val = Math.round(ex.val * scaleQty * 100) / 100;
          nonPctSumVal += val; nonPctRows.push(rCur);
          s1.put(rCur, 2, 10, 'num', ex.val);
          s1.put(rCur, 3, 14, 'formula', `B8*B${rCur}`, val);
        } else if (ex.type === 'pct') {
          const val = Math.round(scaleRevenue * (ex.val / 100) * 100) / 100;
          pctSumRate += ex.val / 100; pctRows.push(rCur);
          s1.put(rCur, 2, 12, 'num', ex.val / 100);
          s1.put(rCur, 3, 14, 'formula', `B11*B${rCur}`, val);
        } else {
          const val = Math.round(ex.val * 100) / 100;
          nonPctSumVal += val; nonPctRows.push(rCur);
          s1.put(rCur, 2, 10, 'num', ex.val);
          s1.put(rCur, 3, 14, 'formula', `B${rCur}`, val);
        }
        rCur++;
      });

      if (overheadOn && fixedMonthly > 0) {
        const ohVal = Math.round((isMonth ? fixedMonthly : (fixedMonthly / overheadDivisor) * scaleQty) * 100) / 100;
        nonPctSumVal += ohVal; nonPctRows.push(rCur);
        s1.setHeight(rCur, 23);
        s1.put(rCur, 1, 9, 'str', 'Доля аренды и рекламы (пост. расходы)');
        s1.put(rCur, 2, 10, 'num', ohVal);
        s1.put(rCur, 3, 14, 'formula', `B${rCur}`, ohVal);
        rCur++;
      }

      const expEndRow = rCur - 1;
      const totCostRow = rCur;
      const pctCostVal = Math.round(scaleRevenue * pctSumRate * 100) / 100;
      const totalCostNum = Math.round((nonPctSumVal + pctCostVal) * 100) / 100;
      s1.setHeight(totCostRow, 25);
      s1.put(totCostRow, 1, 8, 'str', 'ИТОГО СЕБЕСТОИМОСТЬ', null, [totCostRow, 2]);
      s1.put(totCostRow, 3, 17, 'formula', `SUM(C15:C${expEndRow})`, totalCostNum);

      // Build exact formula expressions for non-percent costs and sum of % rates
      const nonPctExpr = nonPctRows.length ? '(' + nonPctRows.map(rr => `C${rr}`).join('+') + ')' : '0';
      const pctRateExpr = pctRows.length ? '(' + pctRows.map(rr => `B${rr}`).join('+') + ')' : '0';

      // Left side: 3. Financial summary
      const finHeadRow = totCostRow + 2;
      s1.setHeight(finHeadRow, 26);
      s1.put(finHeadRow, 1, 6, 'str', '3. ФИНАНСОВЫЙ ИТОГ (ЖИВЫЕ ФОРМУЛЫ)', null, [finHeadRow, 3]);

      const taxRow = finHeadRow + 1;
      const taxF = makeTaxExpr('B11', `C${totCostRow}`);
      const taxNum = Math.round(computeTax(scaleRevenue, totalCostNum) * 100) / 100;
      s1.setHeight(taxRow, 23);
      s1.put(taxRow, 1, 7, 'str', taxLabelText(), null, [taxRow, 2]);
      s1.put(taxRow, 3, 14, 'formula', taxF, taxNum);

      const profRow = taxRow + 1;
      const profNum = Math.round((scaleRevenue - totalCostNum - taxNum) * 100) / 100;
      s1.setHeight(profRow, 30);
      s1.put(profRow, 1, 8, 'str', 'ЧИСТАЯ ПРИБЫЛЬ ИТОГО', null, [profRow, 2]);
      s1.put(profRow, 3, profNum < 0 ? 25 : 19, 'formula', `B11-C${totCostRow}-C${taxRow}`, profNum);

      const uCostRow = profRow + 1;
      s1.setHeight(uCostRow, 23);
      s1.put(uCostRow, 1, 7, 'str', 'Полная себестоимость 1 ' + cat.unit, null, [uCostRow, 2]);
      s1.put(uCostRow, 3, 14, 'formula', `IFERROR(C${totCostRow}/B8,0)`, Math.round((totalCostNum / scaleQty) * 100) / 100);

      const uProfRow = uCostRow + 1;
      s1.setHeight(uProfRow, 23);
      s1.put(uProfRow, 1, 7, 'str', 'Чистая прибыль с 1 ' + cat.unit, null, [uProfRow, 2]);
      s1.put(uProfRow, 3, 18, 'formula', `IFERROR(C${profRow}/B8,0)`, Math.round((profNum / scaleQty) * 100) / 100);

      const margRow = uProfRow + 1;
      const margNum = scaleRevenue > 0 ? Math.round((profNum / scaleRevenue) * 10000) / 10000 : 0;
      s1.setHeight(margRow, 23);
      s1.put(margRow, 1, 7, 'str', 'Доля прибыли (маржа %)', null, [margRow, 2]);
      s1.put(margRow, 3, 16, 'formula', `IFERROR(C${profRow}/B11,0)`, margNum);

      const mkupRow = margRow + 1;
      const mkupNum = totalCostNum > 0 ? Math.round(((scaleRevenue - totalCostNum) / totalCostNum) * 10000) / 10000 : 0;
      s1.setHeight(mkupRow, 23);
      s1.put(mkupRow, 1, 7, 'str', 'Наценка на себестоимость (%)', null, [mkupRow, 2]);
      s1.put(mkupRow, 3, 16, 'formula', `IFERROR((B11-C${totCostRow})/C${totCostRow},0)`, mkupNum);

      // Right side (E:G): 1. Health & Red Price
      s1.put(4, 5, 3, 'str', '4. ДИАГНОСТИКА ЦЕНЫ И МАРЖИ', null, [4, 7]);
      const healthText = profNum < 0 ? '🔴 Убыток — поднимите цену!' : (margNum >= 0.25 ? '🟢 Отличная маржа (≥ 25%)' : (margNum >= 0.12 ? '🟡 Средняя маржа (12–25%)' : '🔴 Опасно низкая (< 12%)'));
      s1.put(5, 5, 7, 'str', 'Статус прибыльности', null, [5, 5]);
      s1.put(5, 6, 20, 'formula', `IF(C${profRow}<0,"🔴 Убыток — поднимите цену!",IF(C${margRow}>=0.25,"🟢 Отличная маржа (≥ 25%)",IF(C${margRow}>=0.12,"🟡 Средняя маржа (12–25%)","🔴 Опасно низкая (< 12%)")))`, healthText, [5, 7]);

      const denomBe = 1 - pctSumRate - taxOnRevRate;
      const minPriceNum = denomBe > 0 ? Math.round(((nonPctSumVal / scaleQty) / denomBe) * 100) / 100 : 0;
      const minPriceFormula = `IFERROR((${nonPctExpr}/B8)/(1-${pctRateExpr}-${taxOnRevRate.toFixed(4)}),0)`;
      s1.put(6, 5, 7, 'str', '«Красная цена» (точка нуля за 1 ед.)', null, [6, 5]);
      s1.put(6, 6, 25, 'formula', minPriceFormula, minPriceNum, [6, 7]);

      s1.put(7, 5, 7, 'str', 'Запас прочности от цены (%)', null, [7, 5]);
      const safetyNum = effPrice > 0 ? Math.round(((effPrice - minPriceNum) / effPrice) * 10000) / 10000 : 0;
      s1.put(7, 6, 16, 'formula', 'IFERROR((B9-F6)/B9,0)', safetyNum, [7, 7]);

      // Right side: 2. HONEST Matrix of Discounts & Price Increase (recalculates % fees AND tax!)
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
        s1.setHeight(rr, 23);
        const revRef = `F${rr}`;
        const revF = `B11*${mult}`;
        const revVal = Math.round(scaleRevenue * mult * 100) / 100;
        const costF = `(${nonPctExpr}+${revRef}*${pctRateExpr})`;
        const costVal = nonPctSumVal + revVal * pctSumRate;
        const tF = makeTaxExpr(revRef, costF);
        const profVal = Math.round((revVal - costVal - computeTax(revVal, costVal)) * 100) / 100;
        s1.put(rr, 5, mult === 1.0 ? 8 : 7, 'str', lbl);
        s1.put(rr, 6, 14, 'formula', revF, revVal);
        s1.put(rr, 7, profVal < 0 ? 25 : 18, 'formula', `${revRef}-${costF}-${tF}`, profVal);
      });

      // Right side: 3. Raw Material Stress Test
      s1.setHeight(17, 26); s1.setHeight(18, 24);
      s1.put(17, 5, 3, 'str', '6. СТРЕСС-ТЕСТ: ЕСЛИ СЫРЬЁ ПОДОРОЖАЕТ', null, [17, 7]);
      s1.put(18, 5, 5, 'str', 'Рост закупки / сырья');
      s1.put(18, 6, 5, 'str', 'Доп. расход (₽)');
      s1.put(18, 7, 6, 'str', 'Прибыль останется');

      [[19, 'Сырьё вырастет на +10%', 0.1], [20, 'Сырьё вырастет на +20%', 0.2]].forEach(([rr, lbl, inc]) => {
        s1.setHeight(rr, 23);
        const deltaF = `C15*${inc}`;
        const deltaVal = Math.round(baseTotal * inc * 100) / 100;
        const newCostF = `(C${totCostRow}+F${rr})`;
        const newCostVal = totalCostNum + deltaVal;
        const tF = makeTaxExpr('B11', newCostF);
        const pVal = Math.round((scaleRevenue - newCostVal - computeTax(scaleRevenue, newCostVal)) * 100) / 100;
        s1.put(rr, 5, 7, 'str', lbl);
        s1.put(rr, 6, 14, 'formula', deltaF, deltaVal);
        s1.put(rr, 7, pVal < 0 ? 25 : 18, 'formula', `B11-${newCostF}-${tF}`, pVal);
      });

      // Right side: Navigation cards (generous heights, zero clipped text!)
      s1.setHeight(22, 26); s1.setHeight(23, 34); s1.setHeight(24, 34); s1.setHeight(25, 28);
      s1.put(22, 5, 3, 'str', 'НАВИГАЦИЯ ПО КНИГЕ «МАРЖА 2.0»', null, [22, 7]);
      s1.put(23, 5, 21, 'str', '📄 Вкладка «Смета для клиента (А4)» — готовый бланк КП без вашей себестоимости. Можно сразу сохранить в PDF и отправить заказчику!', null, [23, 7]);
      s1.put(24, 5, 21, 'str', '🚀 Вкладка «Что внутри PRO» — сравнение с полной версией (6–7 листов), живой пример План-Факта и все 5 бизнес-моделей.', null, [24, 7]);
      s1.put(25, 5, 20, 'str', '1 модель PRO: 990 ₽   |   Все 5 моделей (ALL-IN): 2 490 ₽', null, [25, 7]);

      if (SITE_URL) {
        s1.setHeight(27, 26);
        s1.put(27, 5, 21, 'str', 'Открыть полную версию на сайте: ' + SITE_URL + '?niche=' + cat.id, null, [27, 7]);
      }

      sheets.push({ name: '💰 Расчёт и Сценарии', xml: s1.toXml([36, 17, 18, 3, 30, 17, 19], { tab: '065F46' }) });

      if (hasRecipe) {
        sheets.push({ name: '🧪 Ваша рецептура', xml: recSheetXml });
      }

      /* ===== TAB 2 (or 3): 📄 Смета для клиента (А4) — STYLISH COLORED MULTI-ROW KP ===== */
      const sk = StyledXlsx.createSheetBuilder();
      const kpIdx = sheets.length; // 0-based index for Print_Area
      const todayStr = new Date().toLocaleDateString('ru-RU');
      sk.setHeight(1, 38); sk.setHeight(2, 26); sk.setHeight(3, 10);
      sk.setHeight(4, 26); sk.setHeight(5, 26); sk.setHeight(6, 28); sk.setHeight(7, 28); sk.setHeight(8, 28); sk.setHeight(9, 10);
      sk.setHeight(10, 30); sk.setHeight(11, 28); sk.setHeight(12, 25); sk.setHeight(13, 25); sk.setHeight(14, 25); sk.setHeight(15, 25);
      sk.setHeight(16, 25); sk.setHeight(17, 28); sk.setHeight(18, 34); sk.setHeight(19, 12);
      sk.setHeight(20, 26); sk.setHeight(21, 24); sk.setHeight(22, 24); sk.setHeight(23, 24); sk.setHeight(24, 24);
      sk.setHeight(25, 12); sk.setHeight(26, 28); sk.setHeight(27, 12); sk.setHeight(28, 56);

      // Branded dark banner with emerald bottom accent
      sk.put(1, 1, 26, 'str', '  📄 КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ И СМЕТА', null, [1, 6]);
      sk.put(2, 1, 2, 'str', '  Готовый печатный бланк А4 · Ваша себестоимость и прибыль скрыты от клиента · Жёлтые поля можно дополнять прямо в Excel', null, [2, 6]);

      // Two color-framed header blocks: Supplier (Emerald) | Client & Order (Slate + Amber)
      sk.put(4, 1, 30, 'str', '1. ИСПОЛНИТЕЛЬ / ПРОДАВЕЦ', null, [4, 3]);
      sk.put(4, 4, 3, 'str', '2. ЗАКАЗЧИК И ПАРАМЕТРЫ КП', null, [4, 6]);

      sk.put(5, 1, 27, 'str', 'Компания / мастер:', null, [5, 2]);
      sk.put(5, 3, 31, 'formula', `'💰 Расчёт и Сценарии'!B5`, brand);
      sk.put(5, 4, 34, 'str', 'Клиент / компания:');
      sk.put(5, 5, 9, 'str', 'Введите имя или компанию клиента', null, [5, 6]);

      sk.put(6, 1, 27, 'str', 'Телефон / мессенджер:', null, [6, 2]);
      sk.put(6, 3, 9, 'str', '+7 (999) 000-00-00 | Telegram');
      sk.put(6, 4, 34, 'str', 'Дата и номер КП:');
      sk.put(6, 5, 9, 'str', todayStr);
      sk.put(6, 6, 9, 'str', '№ КП-001');

      sk.put(7, 1, 27, 'str', 'ИНН / статус:', null, [7, 2]);
      sk.put(7, 3, 9, 'str', 'Самозанятый / ИП (укажите ИНН)');
      sk.put(7, 4, 34, 'str', 'Срок действия КП:');
      sk.put(7, 5, 9, 'str', '14 календарных дней', null, [7, 6]);

      sk.put(8, 1, 27, 'str', 'Формат расчёта:', null, [8, 2]);
      sk.put(8, 3, 13, 'formula', `'💰 Расчёт и Сценарии'!B7`, modeName);
      sk.put(8, 4, 34, 'str', 'Примечание к заказу:');
      sk.put(8, 5, 9, 'str', 'Индивидуальный расчёт под запрос', null, [8, 6]);

      // 5-row Specification Table (Row 1 auto-linked + 4 editable rows!)
      sk.put(10, 1, 5, 'str', '№');
      sk.put(10, 2, 5, 'str', 'Наименование товара / услуги (строки 2–5 можно дописать вручную)', null, [10, 3]);
      sk.put(10, 4, 4, 'str', 'Кол-во (' + cat.unit + ')');
      sk.put(10, 5, 4, 'str', 'Цена за 1 ' + cat.unit);
      sk.put(10, 6, 6, 'str', 'Сумма (₽)');

      // Row 11: Main product linked live to Tab 1 (mint highlight + emerald border)
      sk.put(11, 1, 32, 'num', 1);
      sk.put(11, 2, 31, 'formula', `'💰 Расчёт и Сценарии'!B6`, product, [11, 3]);
      sk.put(11, 4, 32, 'formula', `'💰 Расчёт и Сценарии'!B8`, scaleQty);
      sk.put(11, 5, 33, 'formula', `'💰 Расчёт и Сценарии'!B9`, effPrice);
      sk.put(11, 6, 18, 'formula', 'IF(B11="","",D11*E11)', scaleRevenue);

      // Rows 12–15: 4 extra editable yellow rows with live auto-number & auto-sum formulas!
      [12, 13, 14, 15].forEach((rr, idx) => {
        const posNum = idx + 2;
        sk.put(rr, 1, 24, 'formula', `IF(B${rr}="","",${posNum})`, '');
        sk.put(rr, 2, 9, 'str', '', null, [rr, 3]);
        sk.put(rr, 4, 35, 'str', '');
        sk.put(rr, 5, 10, 'str', '');
        sk.put(rr, 6, 14, 'formula', `IF(B${rr}="","",IFERROR(D${rr}*E${rr},0))`, '');
      });

      // Totals block with colored borders & live extra discount %
      sk.put(16, 1, 34, 'str', 'Подытог по всем позициям сметы:', null, [16, 5]);
      sk.put(16, 6, 17, 'formula', 'SUM(F11:F15)', scaleRevenue);

      sk.put(17, 1, 27, 'str', isBatch && batchDiscount > 0 ? `Доп. скидка на всё КП (в строке 1 уже учтена скидка партии ${batchDiscount}%) — укажите % справа:` : 'Скидка клиенту на всё КП (введите % в жёлтой ячейке справа):', null, [17, 4]);
      sk.put(17, 5, 12, 'num', 0);
      sk.put(17, 6, 14, 'formula', 'F16*E17', 0);

      sk.put(18, 1, 29, 'str', '  ИТОГО К ОПЛАТЕ ПО СМЕТЕ:', null, [18, 5]);
      sk.put(18, 6, 28, 'formula', 'F16-F17', scaleRevenue);

      // Section 3: Colored Terms & Conditions block
      sk.put(20, 1, 30, 'str', '3. УСЛОВИЯ ОПЛАТЫ, СРОКИ, ДОСТАВКА И ГАРАНТИЯ', null, [20, 6]);
      sk.put(21, 1, 27, 'str', 'Условия оплаты:', null, [21, 2]);
      sk.put(21, 3, 9, 'str', 'Предоплата 50% при запуске, 50% перед отгрузкой / сдачей', null, [21, 6]);
      sk.put(22, 1, 27, 'str', 'Срок выполнения:', null, [22, 2]);
      sk.put(22, 3, 9, 'str', '3–5 рабочих дней с момента согласования и предоплаты', null, [22, 6]);
      sk.put(23, 1, 27, 'str', 'Доставка и упаковка:', null, [23, 2]);
      sk.put(23, 3, 9, 'str', 'Самовывоз, курьер или ТК (СДЭК / ПЭК) в защитной упаковке', null, [23, 6]);
      sk.put(24, 1, 27, 'str', 'Гарантия / сервис:', null, [24, 2]);
      sk.put(24, 3, 9, 'str', 'Гарантия качества и замена при производственном браке', null, [24, 6]);

      // Signatures with soft slate/emerald framing
      sk.put(26, 1, 34, 'str', 'Исполнитель: ______________________ / подпись', null, [26, 3]);
      sk.put(26, 4, 27, 'str', 'Согласовано (Заказчик): ______________________', null, [26, 6]);

      // Helpful note OUTSIDE Print_Area (won't show up in client PDF!)
      sk.put(28, 1, 21, 'str', '📌 Как отправить клиенту в PDF: нажмите Файл → Печать → Сохранить как PDF (область печати A1:F26 уже настроена ровно на 1 лист А4, эта подсказка в PDF не попадёт!). В PRO-версии «Маржа 2.0» позиции выбираются из выпадающего списка прайса (до 10 строк), а справа автоматически считается ваша скрытая прибыль по сделке.', null, [28, 6]);

      sheets.push({ name: '📄 Смета для клиента (А4)', xml: sk.toXml([6, 24, 22, 18, 17, 19], { tab: '0F172A', grid: false, fitA4: true }) });
      definedNames.push({ name: '_xlnm.Print_Area', localSheetId: kpIdx, ref: `'📄 Смета для клиента (А4)'!$A$1:$F$26` });

      /* ===== FINAL TAB: 🚀 Что внутри PRO (Spacious Premium Showcase!) ===== */
      const sp = StyledXlsx.createSheetBuilder();
      sp.setHeight(1, 34); sp.setHeight(2, 24); sp.setHeight(3, 10); sp.setHeight(4, 26); sp.setHeight(5, 26);
      sp.put(1, 1, 1, 'str', '  МАРЖА 2.0 PRO — ЧТО ОТКРОЕТСЯ В ПОЛНОЙ СИСТЕМЕ', null, [1, 6]);
      sp.put(2, 1, 2, 'str', '  Готовый файл Microsoft Excel (.xlsx) без аккаунта Google — и полностью открывается в Google Таблицах', null, [2, 6]);

      sp.put(4, 1, 3, 'str', '1. СРАВНЕНИЕ: ВАШ БЕСПЛАТНЫЙ LITE VS ПОЛНАЯ PRO-СИСТЕМА', null, [4, 6]);
      sp.put(5, 1, 5, 'str', 'Возможность', null, [5, 2]);
      sp.put(5, 3, 4, 'str', 'Бесплатный Lite', null, [5, 4]);
      sp.put(5, 5, 6, 'str', 'Полная PRO-система «Маржа 2.0»', null, [5, 6]);

      const comp = [
        ['Количество товаров в прайсе', '1 позиция за раз', 'Весь ассортимент (50–300+ позиций) на одном экране'],
        ['База сырья / закупки / расходников', 'Нет — ввод руками', 'Есть! Поменяли цену 1 раз → пересчёт всех товаров и рецептов'],
        ['Рецептуры (ТТК в г/мл или % + отходы)', 'Только по 1 товару', 'Отдельный 7-й лист на десятки техкарт с контролем 100%'],
        ['Проверка опта (−10/−20/−30%) и акций WB', 'По 1 товару', 'Автоматически по всему прайсу + красная подсветка убытка'],
        ['Бланк КП и Смета в PDF (А4)', 'Бланк А4 до 5 позиций', 'До 10 позиций из прайса, реквизиты + скрытая прибыль справа'],
        ['Учёт заказов и План-Факт месяца', 'Нет', 'Журнал на 200 заказов, прогресс-бар к цели и ТОП товаров'],
        ['Защита от ошибок и инструкция', 'Базовая разметка', 'Лист «Старт за 5 шагов» + защита всех расчётных формул'],
        ['Формат и совместимость', 'Lite Excel (.xlsx)', 'PRO Excel (.xlsx) — работает на ПК и в Google Таблицах']
      ];
      comp.forEach(([f, l, p], i) => {
        const rr = 6 + i; sp.setHeight(rr, 28);
        sp.put(rr, 1, 8, 'str', f, null, [rr, 2]);
        sp.put(rr, 3, 13, 'str', l, null, [rr, 4]);
        sp.put(rr, 5, 21, 'str', p, null, [rr, 6]);
      });

      // Live interactive Plan-Fact demo
      sp.setHeight(15, 26); sp.setHeight(16, 26); sp.setHeight(17, 30);
      sp.put(15, 1, 3, 'str', '2. ЖИВОЙ ПРИМЕР ДАШБОРДА «ПЛАН-ФАКТ» ИЗ PRO (ПОПРОБУЙТЕ ПОМЕНЯТЬ ЦЕЛЬ В A17!)', null, [15, 6]);
      sp.put(16, 1, 4, 'str', 'Цель прибыли на руки (жёлтая)', null, [16, 2]);
      sp.put(16, 3, 6, 'str', 'Чистая прибыль факт (мятная)');
      sp.put(16, 4, 5, 'str', 'Осталось до цели');
      sp.put(16, 5, 5, 'str', 'Прогресс к цели (живая формула)', null, [16, 6]);
      sp.put(17, 1, 10, 'num', 150000, null, [17, 2]);
      sp.put(17, 3, 19, 'num', 108500);
      sp.put(17, 4, 14, 'formula', 'MAX(0,A17-C17)', 41500);
      sp.put(17, 5, 22, 'formula', 'REPT("█",ROUND(MAX(0,MIN(1,IFERROR(C17/A17,0)))*12,0))&REPT("░",12-ROUND(MAX(0,MIN(1,IFERROR(C17/A17,0)))*12,0))&" "&ROUND(IFERROR(C17/A17,0)*100,0)&"%"', '█████████░░░ 72%', [17, 6]);

      // All 5 models + Approved pricing (990 / 2490)
      sp.setHeight(19, 26);
      sp.put(19, 1, 3, 'str', '3. ВСЕ 5 ГОТОВЫХ БИЗНЕС-МОДЕЛЕЙ «МАРЖА 2.0» (ОПЛАТА 1 РАЗ, НАВСЕГДА)', null, [19, 6]);
      const models = [
        ['1. Производство и крафт (6 листов)', 'База сырья, прайс, общие расходы на 1 шт., опт −10/−20/−30%, КП А4, План-Факт (200 заказов)', '990 ₽'],
        ['2. Кондитерка и Общепит с ТТК (7 листов)', 'Техкарты в г/мл, точный пересчёт нетто/брутто и потерь, автоперенос в прайс и КП А4', '990 ₽'],
        ['3. Маркетплейсы WB / Ozon (6 листов)', 'Закупка+ФФ, % выкупа, обратная логистика, комиссия, ДРР, ROI и проверка акций −15%', '990 ₽'],
        ['4. Услуги, время и выезд (6 листов)', 'Длительность (ч), % мастеру, расходники, выезд, прибыль в час (₽/ч) и абонементы', '990 ₽'],
        ['5. Плёнка ПВД и смеси % (7 листов)', 'Рецептура в % с контролем суммы 100%, % тех. отхода, переделы, расчёт в ₽/кг и КП А4', '990 ₽'],
        ['★ БИБЛИОТЕКА ALL-IN (все 5 моделей сразу)', 'Все 5 файлов Excel (.xlsx), совместимых с Google Таблицами + будущие обновления (выгода 50%)', '2 490 ₽']
      ];
      models.forEach(([mn, md, mp], i) => {
        const rr = 20 + i; sp.setHeight(rr, 32);
        const isAll = i === 5;
        sp.put(rr, 1, isAll ? 21 : 8, 'str', mn, null, [rr, 2]);
        sp.put(rr, 3, isAll ? 21 : 7, 'str', md, null, [rr, 5]);
        sp.put(rr, 6, isAll ? 20 : 17, 'str', mp);
      });

      sp.setHeight(27, 30);
      sp.put(27, 1, 20, 'str', 'Аккаунт Google не обязателен: файл Microsoft Excel (.xlsx) работает на ПК без интернета и открывается в Google Таблицах!', null, [27, 6]);

      sheets.push({ name: '🚀 Что внутри PRO', xml: sp.toXml([24, 18, 22, 18, 24, 18], { tab: '047857' }) });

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
      showMsg(`Файл ${safeName} скачан (${sheets.length} вкладки: расчёт, смета А4 и обзор PRO).`);
    }

    /* ==================== STORAGE & EVENTS ==================== */
    function saveToStorage(showToast) {
      const payload = {
        catId: state.catId, calcMode: state.calcMode, includeOverhead: state.includeOverhead,
        taxMode: state.taxMode, customTaxRate: state.customTaxRate, customTaxBase: state.customTaxBase,
        brandName: $('brandName').value, productName: $('productName').value,
        baseCost: parseNum($('baseCost').value, 0, 1e9), price: parseNum($('price').value, 0, 1e9),
        monthQty: parseNum($('monthQty').value, 1, 1e9), overheadDivisor: parseNum($('overheadDivisor').value, 1, 1e9),
        fixedMonthly: parseNum($('fixedMonthly').value, 0, 1e10), batchQty: parseNum($('batchQty').value, 1, 1e9),
        batchDiscount: parseNum($('batchDiscount').value, 0, 90),
        extras: state.extras, recipe: state.recipe, savedAt: new Date().toLocaleTimeString('ru-RU')
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        $('saveMeta').textContent = 'Сохранено в браузере в ' + payload.savedAt;
        if (showToast) showMsg('Расчёт сохранён в вашем браузере.');
      } catch (e) {}
    }

    function loadFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const d = JSON.parse(raw);
        if (!d || typeof d !== 'object') return false;
        const validCat = CATEGORIES.find(c => c.id === d.catId) || CATEGORIES[0];
        state.catId = validCat.id;
        state.calcMode = ['unit', 'batch', 'month'].includes(d.calcMode) ? d.calcMode : 'batch';
        state.includeOverhead = Boolean(d.includeOverhead);
        state.taxMode = ['4','6','15','custom'].includes(String(d.taxMode)) ? String(d.taxMode) : '4';
        state.customTaxRate = parseNum(d.customTaxRate, 0, 100) || 6;
        state.customTaxBase = d.customTaxBase === 'profit' ? 'profit' : 'revenue';
        if (Array.isArray(d.extras) && d.extras.length) state.extras = d.extras;
        if (Array.isArray(d.recipe)) state.recipe = d.recipe;
        $('brandName').value = d.brandName || validCat.brand;
        $('productName').value = d.productName || validCat.product;
        $('baseCost').value = d.baseCost ?? validCat.baseCost;
        $('price').value = d.price ?? validCat.price;
        $('monthQty').value = d.monthQty ?? validCat.monthQty;
        $('overheadDivisor').value = d.overheadDivisor ?? validCat.monthQty;
        $('fixedMonthly').value = d.fixedMonthly ?? validCat.fixedMonthly;
        $('batchQty').value = d.batchQty ?? validCat.batchQty;
        $('batchDiscount').value = d.batchDiscount ?? validCat.batchDiscount;
        if (d.savedAt) $('saveMeta').textContent = 'Последнее сохранение: ' + d.savedAt;
        renderCats(); renderRecipeUI(); renderModeUI(); renderTaxUI(); renderExtras(); renderPreviewSection(); calc(false);
        return true;
      } catch (e) { return false; }
    }

    $('addIngredientBtn').addEventListener('click', () => {
      const cat = getCat();
      state.recipe.push({ name: cat.arch === 'recipe_pct' ? 'Новая добавка' : 'Новый ингредиент', unitPrice: 200, qty: cat.arch === 'recipe_pct' ? 5 : 50, loss: 3 });
      renderRecipeUI(); calc(true);
    });
    document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => { state.calcMode = b.dataset.mode; calc(true); }));
    $('includeOverhead').addEventListener('change', e => { if (state.calcMode !== 'month') { state.includeOverhead = e.target.checked; calc(true); } });
    document.querySelectorAll('.tax-btn').forEach(b => b.addEventListener('click', () => { state.taxMode = b.dataset.tax; renderTaxUI(); calc(true); }));
    $('customTaxRate').addEventListener('input', e => { state.customTaxRate = parseNum(e.target.value, 0, 100); calc(true); });
    $('customTaxBase').addEventListener('change', e => { state.customTaxBase = e.target.value; calc(true); });
    ['baseCost', 'price', 'monthQty', 'overheadDivisor', 'fixedMonthly', 'batchQty', 'batchDiscount', 'brandName', 'productName'].forEach(id => $(id).addEventListener('input', () => calc(true)));

    $('excelBtn').addEventListener('click', exportStyledExcel);
    $('saveBtn').addEventListener('click', () => saveToStorage(true));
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
      try { await navigator.clipboard.writeText(txt); showMsg('Смета скопирована в буфер обмена.'); }
      catch { showMsg('Не удалось скопировать автоматически.'); }
    });
    $('resetBtn').addEventListener('click', () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      state.calcMode = 'batch'; state.includeOverhead = false;
      selectCategory(state.catId, false);
      showMsg('Сброшено к значениям по умолчанию.');
    });

    /* ==================== MODAL (ACCESSIBLE & CLEAN) ==================== */
    function closeModal() { $('payModal').classList.remove('open'); }
    function openModal(mode) {
      activeModalMode = mode === 'bundle' ? 'bundle' : 'single';
      const offer = activeModalMode === 'bundle' ? PRO_OFFERS.bundle : (PRO_OFFERS[state.catId] || PRO_OFFERS.craft);
      $('modalTitle').textContent = offer.title;
      $('modalFormatBadge').innerHTML = `<span class="pill">${escHtml(offer.format)}</span>`;
      $('modalDesc').textContent = activeModalMode === 'bundle'
        ? 'Полная библиотека из 5 бизнес-моделей: Крафт, Кондитерка ТТК, Маркетплейсы WB/Ozon, Услуги/час и Плёнка ПВД (%).'
        : 'Готовая система из 6–7 связанных листов: База сырья, прайс, проверка опта, бланк КП в PDF и План-Факт на 200 заказов.';
      $('modalPrice').textContent = offer.price;
      const ready = SALES_OPEN && !offer.url.startsWith('#');
      const payBtn = $('modalPayBtn');
      const notice = $('modalNotice');
      if (ready) {
        payBtn.textContent = 'Перейти к безопасной оплате';
        notice.textContent = 'Оплата один раз через защищённую платёжную форму. Чек придёт на email.';
      } else if (CONTACT_URL) {
        payBtn.textContent = 'Написать и получить доступ';
        notice.textContent = 'Сейчас идёт финальная настройка автооплаты — можете написать напрямую.';
      } else {
        payBtn.textContent = 'Скоро откроется приём оплат (пока качайте бесплатный Excel)';
        notice.textContent = 'Мы заканчиваем финальную проверку таблиц перед запуском. Бесплатный Excel уже полностью работает!';
      }
      $('payModal').classList.add('open');
    }
    window.openModal = openModal;

    $('modalPayBtn').addEventListener('click', () => {
      const offer = activeModalMode === 'bundle' ? PRO_OFFERS.bundle : (PRO_OFFERS[state.catId] || PRO_OFFERS.craft);
      const ready = SALES_OPEN && !offer.url.startsWith('#');
      if (ready) {
        window.open(offer.url, '_blank', 'noopener');
      } else if (CONTACT_URL) {
        window.open(CONTACT_URL, '_blank', 'noopener');
      } else {
        closeModal();
        const calcEl = $('calculator');
        if (calcEl) calcEl.scrollIntoView({ behavior: 'smooth' });
        showMsg('Приём оплат откроется после финальной проверки. Пока протестируйте бесплатный Excel!');
      }
    });

    $('bizPick').addEventListener('change', e => { if (e.target.value) selectCategory(e.target.value, true); });
    $('openProModalBtn').addEventListener('click', () => openModal('single'));
    $('closeModalBtn').addEventListener('click', closeModal);
    $('payModal').addEventListener('click', e => { if (e.target === $('payModal')) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('payModal').classList.contains('open')) closeModal(); });

    if (CONTACT_URL && CONTACT_LABEL) {
      $('footerContactVal').innerHTML = `<a href="${escHtml(CONTACT_URL)}" target="_blank" rel="noopener" style="color:var(--brand);text-decoration:underline;">${escHtml(CONTACT_LABEL)}</a>`;
    }

    const urlNiche = new URLSearchParams(window.location.search).get('niche');
    const pageNiche = window.DEFAULT_NICHE || '';
    if (urlNiche && CATEGORIES.some(c => c.id === urlNiche)) selectCategory(urlNiche, false);
    else if (pageNiche && CATEGORIES.some(c => c.id === pageNiche)) selectCategory(pageNiche, false);
    else if (!loadFromStorage()) selectCategory('craft', false);