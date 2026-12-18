const SPREADSHEET_ID = '1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680';
const SHEET_NAME = 'Sheet1'; // Измените если название вкладки другое

function doPost(e) {
  try {
    // Парсим FormData параметры
    const data = e.parameter;
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found: ' + SHEET_NAME })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const timestamp = new Date();
    const requestId = 'REQ-' + timestamp.getTime();
    
    // Порядок колонок: request_id, created_at, name, email, phone, age, course, utm_source, utm_medium, utm_campaign, utm_content
    const newRow = [
      requestId,
      timestamp,
      data.name || '',
      data.email || '',
      data.phone || '',
      data.age || '',
      data.course || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
      data.utm_content || ''
    ];
    
    sheet.appendRow(newRow);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: 'Application submitted successfully',
        request_id: requestId,
        timestamp: timestamp.toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: false, 
        error: error.toString() 
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ message: 'GET requests not supported' })
  ).setMimeType(ContentService.MimeType.JSON);
}
