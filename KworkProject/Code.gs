/**
 * Автоматическая подготовка Google-таблицы под материалы проекта.
 *
 * Перед запуском заполните CONFIG: названия вкладок, заголовки,
 * ID презентации и трёх изображений/скриншотов.
 */
const CONFIG = {
  spreadsheetTitle: 'Материалы проекта',
  sheets: [
    { name: 'Главная', headers: ['Параметр', 'Значение'] },
    { name: 'Материалы', headers: ['№', 'Название', 'Тип', 'ID', 'Ссылка'] },
    { name: 'Информация', headers: ['Поле', 'Описание'] }
  ],
  presentationId: 'ВСТАВЬТЕ_ID_ПРЕЗЕНТАЦИИ',
  screenshots: [
    { title: 'Скриншот 1', id: 'ВСТАВЬТЕ_ID_1' },
    { title: 'Скриншот 2', id: 'ВСТАВЬТЕ_ID_2' },
    { title: 'Скриншот 3', id: 'ВСТАВЬТЕ_ID_3' }
  ]
};

/** Создаёт и оформляет вкладки таблицы. Безопасно повторно запускается. */
function setupProjectSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Откройте скрипт из нужной Google-таблицы.');

  ss.rename(CONFIG.spreadsheetTitle);

  CONFIG.sheets.forEach(def => {
    const sheet = ss.getSheetByName(def.name) || ss.insertSheet(def.name);
    sheet.clear();
    sheet.getRange(1, 1, 1, def.headers.length).setValues([def.headers]);
    sheet.getRange(1, 1, 1, def.headers.length)
      .setFontWeight('bold')
      .setBackground('#d9eaf7');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, def.headers.length);
  });

  fillMainSheet_(ss);
  fillMaterialsSheet_(ss);
  fillInfoSheet_(ss);
  SpreadsheetApp.flush();
}

/** Заполняет главную вкладку общими параметрами. */
function fillMainSheet_(ss) {
  const sheet = ss.getSheetByName('Главная');
  const rows = [
    ['Название проекта', CONFIG.spreadsheetTitle],
    ['ID презентации', CONFIG.presentationId],
    ['Количество скриншотов', CONFIG.screenshots.length],
    ['Статус', 'Шаблон подготовлен — заполните ID материалов']
  ];
  sheet.getRange(2, 1, rows.length, 2).setValues(rows);
  sheet.autoResizeColumns(1, 2);
}

/** Добавляет презентацию и три скриншота в список материалов. */
function fillMaterialsSheet_(ss) {
  const sheet = ss.getSheetByName('Материалы');
  const items = [
    [1, 'Презентация', 'Google Slides', CONFIG.presentationId],
    ...CONFIG.screenshots.map((item, index) =>
      [index + 2, item.title, 'Изображение / скриншот', item.id])
  ];
  const rows = items.map(item => {
    const id = item[3];
    const url = isConfiguredId_(id) ? driveUrl_(id) : '';
    return [...item, url];
  });
  sheet.getRange(2, 1, rows.length, 5).setValues(rows);
  sheet.autoResizeColumns(1, 5);
}

/** Заполняет вкладку пояснениями и инструкцией. */
function fillInfoSheet_(ss) {
  const sheet = ss.getSheetByName('Информация');
  const rows = [
    ['Назначение', 'Единая таблица для хранения ссылок на материалы проекта.'],
    ['Как заполнить', 'Замените тестовые значения ID в CONFIG на реальные ID файлов Google Drive.'],
    ['Запуск', 'В редакторе Apps Script запустите setupProjectSpreadsheet().'],
    ['Проверка', 'Убедитесь, что созданы 3 вкладки и на вкладке Материалы есть 4 записи.'],
    ['Важно', 'Скрипт не загружает файлы и не меняет права доступа — он только формирует ссылки.']
  ];
  sheet.getRange(2, 1, rows.length, 2).setValues(rows);
  sheet.getRange(1, 1, rows.length + 1, 2).setWrap(true);
  sheet.autoResizeColumns(1, 2);
}

/** Добавляет меню для повторного запуска настройки. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Настройка проекта')
    .addItem('Создать / обновить таблицу', 'setupProjectSpreadsheet')
    .addToUi();
}

function isConfiguredId_(id) {
  return Boolean(id) && !String(id).startsWith('ВСТАВЬТЕ_');
}

function driveUrl_(id) {
  return 'https://drive.google.com/open?id=' + encodeURIComponent(id);
}
