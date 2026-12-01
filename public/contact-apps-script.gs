/**
 * Script unifié TECH&DEV — gère candidatures ET contacts
 * dans le MÊME Google Sheet, chaque type dans son propre onglet.
 *
 * À coller dans le script Apps Script DÉJÀ DÉPLOYÉ
 * (celui des candidatures). Pas besoin de redéployer :
 * Google utilise automatiquement la dernière version du code.
 *
 * Lancer setup() une fois après avoir collé le code.
 */

var EMAIL = "techanddev.sn@gmail.com";

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Onglet Candidatures (déjà existant normalement)
  var cand = ss.getSheetByName("Candidatures");
  if (!cand) {
    cand = ss.insertSheet("Candidatures");
    cand.getRange(1, 1, 1, 14).setValues([[
      "Date", "Nom", "Activité", "Secteur", "Ville",
      "Email", "Téléphone", "Réseau", "Site existant", "URL site",
      "Description", "Objectifs", "Précisions", "Statut"
    ]]).setFontWeight("bold");
    cand.setFrozenRows(1);
  }

  // Onglet Contacts
  var cont = ss.getSheetByName("Contacts");
  if (!cont) {
    cont = ss.insertSheet("Contacts");
    cont.getRange(1, 1, 1, 6).setValues([[
      "Date", "Nom", "Email", "Prestation", "Message", "Statut"
    ]]).setFontWeight("bold");
    cont.setFrozenRows(1);
    cont.setColumnWidth(5, 400);
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var p = e.parameter;
    var formType = p.form_type || "candidature";

    if (formType === "contact") {
      handleContact(ss, p);
    } else {
      handleCandidature(ss, p);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function handleCandidature(ss, p) {
  var sheet = ss.getSheetByName("Candidatures");
  if (!sheet) { setup(); sheet = ss.getSheetByName("Candidatures"); }

  var now = new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" });
  sheet.appendRow([
    now, p.nom || "", p.activite || "", p.secteur || "", p.ville || "",
    p.email || "", p.tel || "", p.reseau || "", p.site_existant || "",
    p.site_url || "", p.description || "", p.objectifs || "",
    p.precisions || "", "Nouveau"
  ]);

  GmailApp.sendEmail(EMAIL,
    "Nouvelle candidature – " + (p.nom || "Anonyme"),
    "Nom : " + (p.nom || "-") +
    "\nActivité : " + (p.activite || "-") +
    "\nSecteur : " + (p.secteur || "-") +
    "\nVille : " + (p.ville || "-") +
    "\nEmail : " + (p.email || "-") +
    "\nTel : " + (p.tel || "-") +
    "\nSite existant : " + (p.site_existant || "-") +
    "\nDescription :\n" + (p.description || "-"),
    { name: "TECH&DEV Candidatures" }
  );
}

function handleContact(ss, p) {
  var sheet = ss.getSheetByName("Contacts");
  if (!sheet) { setup(); sheet = ss.getSheetByName("Contacts"); }

  var now = new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" });
  sheet.appendRow([
    now, p.name || "", p.email || "", p.service || "",
    p.message || "", "Nouveau"
  ]);

  GmailApp.sendEmail(EMAIL,
    "Nouveau contact – " + (p.name || "Anonyme"),
    "Nom : " + (p.name || "-") +
    "\nEmail : " + (p.email || "-") +
    "\nPrestation : " + (p.service || "-") +
    "\nMessage :\n" + (p.message || "-"),
    { name: "TECH&DEV Contact" }
  );
}
