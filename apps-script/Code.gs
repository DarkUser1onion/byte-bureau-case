const SPREADSHEET_ID = '1MG50DHhuF7OsVACl2KPTpL7qKvhdoVWhBPbTpUvA680';
const SHEET_NAME = 'leads';

function doPost(e) {
  try {
    const data = e.parameter;
    Logger.log('Received data:', JSON.stringify(data));
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    Logger.log('Spreadsheet opened');
    
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    Logger.log('Sheet found:', sheet ? 'yes' : 'no');
    
    if (!sheet) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found: ' + SHEET_NAME })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const timestamp = new Date();
    const requestId = 'REQ-' + timestamp.getTime();
    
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
    
    Logger.log('Appending row:', JSON.stringify(newRow));
    sheet.appendRow(newRow);
    Logger.log('Row appended successfully');
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: 'Application submitted successfully',
        request_id: requestId,
        timestamp: timestamp.toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Error:', error.toString());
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
