/**
 * Google Apps Script для обработки заявок с сайта Байт-Бюро
 * 
 * Инструкция по развёртыванию:
 * 1. Создайте Google Spreadsheet (например, "Заявки Байт-Бюро")
 * 2. Переименуйте первый лист в "leads"
 * 3. Добавьте заголовки в первую строку:
 *    request_id | created_at | name | email | phone | age | course | utm_source | utm_medium | utm_campaign | utm_content | status
 * 4. Откройте Tools > Script editor
 * 5. Вставьте этот код
 * 6. Deploy > New deployment > Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Скопируйте URL и замените {{SCRIPT_URL}} в contacts.html
 */

// Имя листа для хранения заявок
const SHEET_NAME = 'leads';

/**
 * Обработчик POST-запросов (отправка формы)
 */
function doPost(e) {
  try {
    // Получаем лок для предотвращения одновременной записи
    const lock = LockService.getScriptLock();
    lock.waitLock(10000); // Ждём до 10 секунд
    
    // Парсим данные формы
    const params = e.parameter;
    
    // Валидация обязательных полей
    const validation = validateFormData(params);
    if (!validation.valid) {
      return jsonResponse({ ok: false, error: validation.error });
    }
    
    // Проверка дубликатов request_id
    const sheet = getLeadsSheet();
    if (isDuplicate(sheet, params.request_id)) {
      return jsonResponse({ ok: false, error: 'Заявка с таким ID уже существует' });
    }
    
    // Подготовка данных для записи
    const rowData = prepareRowData(params);
    
    // Добавляем строку в таблицу
    sheet.appendRow(rowData);
    
    // Освобождаем лок
    lock.releaseLock();
    
    // Успешный ответ
    return jsonResponse({ 
      ok: true, 
      request_id: params.request_id 
    });
    
  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return jsonResponse({ 
      ok: false, 
      error: 'Внутренняя ошибка сервера' 
    });
  }
}

/**
 * Обработчик GET-запросов (для тестирования)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ 
    status: 'ok', 
    message: 'Google Apps Script для Байт-Бюро работает. Используйте POST для отправки заявок.' 
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Валидация данных формы
 */
function validateFormData(params) {
  // request_id: формат REQ-UUID
  if (!params.request_id || !params.request_id.match(/^REQ-[A-F0-9-]+$/i)) {
    return { valid: false, error: 'Некорректный request_id' };
  }
  
  // name: обязательное поле
  if (!params.name || params.name.trim() === '') {
    return { valid: false, error: 'Имя обязательно' };
  }
  
  // phone или email: хотя бы один обязателен
  if ((!params.phone || params.phone.trim() === '') && 
      (!params.email || params.email.trim() === '')) {
    return { valid: false, error: 'Укажите телефон или email' };
  }
  
  // age: должен быть в диапазоне 12-17
  const age = parseInt(params.age);
  if (isNaN(age) || age < 12 || age > 17) {
    return { valid: false, error: 'Возраст должен быть от 12 до 17 лет' };
  }
  
  // course: обязательное поле
  const validCourses = ['python', 'web', 'godot', 'ai', 'intensive'];
  if (!params.course || !validCourses.includes(params.course)) {
    return { valid: false, error: 'Некорректный курс' };
  }
  
  return { valid: true };
}

/**
 * Проверка на дубликаты request_id
 */
function isDuplicate(sheet, requestId) {
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();
  
  // Пропускаем заголовок (первая строка)
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === requestId) {
      return true;
    }
  }
  
  return false;
}

/**
 * Подготовка данных для записи в таблицу
 */
function prepareRowData(params) {
  // Порядок колонок: request_id, created_at, name, email, phone, age, course, 
  //                   utm_source, utm_medium, utm_campaign, utm_content, status
  
  const now = new Date();
  const timestamp = Utilities.formatDate(now, 'Europe/Moscow', 'yyyy-MM-dd HH:mm:ss');
  
  return [
    textCell(params.request_id),
    timestamp,
    textCell(params.name),
    textCell(params.email || ''),
    textCell(params.phone || ''),
    parseInt(params.age),
    textCell(params.course),
    textCell(params.utm_source || 'direct'),
    textCell(params.utm_medium || 'none'),
    textCell(params.utm_campaign || 'not_set'),
    textCell(params.utm_content || 'not_set'),
    'new'
  ];
}

/**
 * Защита от формул: преобразует значение в текст
 */
function textCell(value) {
  if (!value) return '';
  
  const str = String(value).trim();
  
  // Если начинается с опасных символов, добавляем одинарную кавычку
  if (str.length > 0 && "=+-@".indexOf(str[0]) !== -1) {
    return "'" + str;
  }
  
  return str;
}

/**
 * Получение листа "leads"
 */
function getLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  // Если лист не существует, создаём его
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    
    // Добавляем заголовки
    const headers = [
      'request_id', 'created_at', 'name', 'email', 'phone', 'age', 'course',
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'status'
    ];
    sheet.appendRow(headers);
    
    // Форматируем заголовки
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#E0473B');
    headerRange.setFontColor('#FFFFFF');
  }
  
  return sheet;
}

/**
 * Формирование JSON-ответа
 */
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Тестовая функция для проверки работы скрипта
 */
function testFormSubmission() {
  const testData = {
    parameter: {
      request_id: 'REQ-TEST-123',
      name: 'Тестовый Иван',
      email: 'test@example.com',
      phone: '+7 999 123-45-67',
      age: '14',
      course: 'python',
      utm_source: 'instagram',
      utm_medium: 'social',
      utm_campaign: 'winter_camp_2026',
      utm_content: 'reel01'
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
