const SPREADSHEET_ID = '1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680';
const SHEET_NAME = 'leads';

function doPost(e) {
  try {
    // Парсим FormData параметры (от fetch с FormData)
    const data = e.parameter;
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found' })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const timestamp = new Date();
    
    const newRow = [
      timestamp,
      data.name || '',
      data.phone || '',
      data.age || '',
      data.course || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
      data.utm_content || '',
      'new'
    ];
    
    sheet.appendRow(newRow);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: 'Application submitted successfully',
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
