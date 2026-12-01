var SHEET_NAME = "Contacts";
var HEADERS = ["Date", "Nom", "Email", "Prestation", "Message", "Statut"];

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 160);
  sheet.setColumnWidth(5, 400);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setup();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    var params = e.parameter;
    var row = [
      new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }),
      params.name || "",
      params.email || "",
      params.service || "",
      params.message || "",
      "Nouveau"
    ];

    sheet.appendRow(row);

    GmailApp.sendEmail(
      "techanddev.sn@gmail.com",
      "Nouveau contact – " + (params.name || "Anonyme"),
      "Nom : " + (params.name || "-") +
      "\nEmail : " + (params.email || "-") +
      "\nPrestation : " + (params.service || "-") +
      "\nMessage :\n" + (params.message || "-"),
      { name: "TECH&DEV Contact" }
    );

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
