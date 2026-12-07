/**
 * @name           New & Leaving Student Automation Script
 * @description    Created for automating the workflow of moving data from "New Students" and "Student Leavers" emails to a Google Sheet
 * @description    GitHub Repo: https://github.com/nh-shaseth/nh-gas
 *                               
 * @description     Notes: 
 *                    - There may be any number of emails assigned to the input label before the script is run.
 *                    - Gmail and Google Sheets need not be open during the execution of this script, given that:
 *                        1.) The input label exists in Gmail and is the same as the "inputLabelName"
 *                        2.) Emails are assigned the input label (or else nothing will happen!!)
 *                        3.) The Sheet ID and Sheet Name are correctly reflected in this script.
 *                    - Filters in Gmail--if configured correctly--can make labelling automatic!
 *                                        
 *                  Dev Notes:
 *                    - If adding back "Coming From" logic, need to add another Column in Sheet
 *                    - Add in input to make it even more user friendly!! No apps script access needed!!
 *                    - Second "Archive" sheet to feed old data (after a set period of time)
 *                    - This script's functionality is based very specifically on the formatting of Jess' update emails, so if that format changes, this script is most definitely going to break.
 *                    
 * @author         shaseth
 * @version        v1.2.0
 */



//***** Configuration Options *****//

const globals = PropertiesService.getScriptProperties();

const dev = true;
const overrideDev = true;

/**
 * @todo  make dev and overrideDev globals and make this the "const" list at the beginning basically but run it when running from Apps Script and not Google Sheets
 */
function setDefaultConfigSettings() {
  globals.setProperties({
    inputLabelName: 'Input',
    outputLabelName: 'Output',
    skipOutput: false,
    addBorders: true,
    highlightRows: true,
    highlightColor: '#f4cccc'
  });
}

/**
 * Set configuration settings depending on user preferences
 * (this is the method run when you press the "Setup" button)
 * 
 * @return {boolean}  Only false if user wants to cancel early
 */
function promptUserConfigSettings() {
  if (!canGetUi()) {
    Logger.log(`WARNING: "promptUserConfigSettings()" closing early because it cannot access UI.`);
    return;
  }
  // Input Label
  const userInputLabel = getUserInput(
    'text',
    'Input label',
    'Please enter a name for the input label ("Input" by default)',
    buttons.OK_CANCEL
  );
  const userInputLabelSelectedButton = userInputLabel.getSelectedButton().toString().toLowerCase();
  const userInputLabelResponseText = userInputLabel.getResponseText();

  if (userInputLabelSelectedButton == 'ok' && userInputLabelResponseText != '') {
    const inputLabelName = userInputLabelResponseText;
    globals.setProperty('inputLabelName', inputLabelName);
  } else if (userInputLabelSelectedButton == 'cancel' || userInputLabelSelectedButton == 'close') {
    return false;
  } else { 
    const inputLabelName = 'Input';
    globals.setProperty('inputLabelName', inputLabelName);
  }

  // Output Label
  const userOutputLabel = getUserInput(
    'text',
    'Output Label',
    'Please enter a name for the output label ("Output" by default)',
    buttons.OK_CANCEL
  );
  const userOutputLabelSelectedButton = userOutputLabel.getSelectedButton().toString().toLowerCase();
  const userOutputLabelResponseText = userOutputLabel.getResponseText();

  if (userOutputLabelSelectedButton == 'ok' && userOutputLabelResponseText != '') {
    const outputLabelName = userOutputLabelResponseText;
    globals.setProperty('outputLabelName', outputLabelName);
  } else if (userOutputLabelSelectedButton == 'cancel' || userOutputLabelSelectedButton == 'close') {
    return false;
  } else {
    const outputLabelName = 'Output';
    globals.setProperty('outputLabelName', outputLabelName);
  }

  // User did not cancel or click out of any prompts during the process
  return true;

  // Text input gathering/usage method:
  // usrInput = getInput('text', 'test', 'test', buttons.OK_CANCEL);
  // console.log(usrInput.getResponseText()); // get user text input
  // console.log(usrInput.getSelectedButton().toString().toLowerCase() == 'ok'); // get button choice

  // Button input gathering/usage method:
  // usrInput = getInput(); // Should be defaulted button input, NOT text.
  // console.log(usrInput.toString().toLowerCase() == 'ok');
}

/**
 * Logs the current global variables and what they are set to
 * 
 * @return {undefined}
 */
function getConfigSettings() {
  Logger.log(globals.getProperties());
}

// Insert the ID of the Google Sheet you want to manipulate (in url e.g. https://docs.google.com/spreadsheets/d/{id_goes_here}/other?stuff)
// const sheetID = "1IImvtHPcEeLf3RMU0EPMJ73vM8sb2jzlVZ23X_5PydA"; // "New NH Students and Device Assigning" ID, equivalent to "const sheetID = SpreadsheetApp.getActiveSpreadsheet().getId();"

const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
const sheetID = activeSpreadsheet.getId();
const sheetName = activeSpreadsheet.getActiveSheet(); // @todo test this!
// const sheetName = "New";



// Specify the exact name of the Sheet (name of the tab at the bottom of the Sheet; typically called "Sheet1" by default)
// const sheetName = SpeadsheetApp.getActiveSpreadsheet();
// const sheetName = "New";

// Set the names of the input and output labels in Gmail
// Emails with the input label assigned will be fed through this script when it is run
// Emails fed through this script will be assigned the output label after it is run
// ################################################
// !!! DON'T PUT ANY SPACES IN THE LABEL NAMES !!! (e.g. "This is a terrible label name!" Script will probably break if you do this!)
// ################################################
//const inputLabelName = "Input";   // This is the label that emails will be sorted into before the script is run (e.g. "Input")
//const outputLabelName = "Output"; // This is the label that emails will be sorted into after the script finishes (e.g. "Output")

// Set "true" or "false" for whether the email should be assigned the output label after the script is run
// Note: the output label will still be created if it doesn't already exist (even if this is set to true)
// Note: Setting this to "true" is mostly for testing purposes
const skipOutput = globals.getProperty('skipOutput'); // (default: false)

// Set "true" or "false" for adding full borders to entries
const addBorders = globals.getProperty('addBorders'); // (default: true)

// Set "true" or "false" for highlighting entries
const highlightRows = globals.getProperty('highlightRows'); // (default: true)

// Highlight color (in Hex)
const highlightColor = globals.getProperty('highlightColor'); // (default: #f4cccc)


// Examples of common-ish hex colors:
// Light Gray	            #f3f3f3
// Light Red  	          #f4cccc
// Light Orange	          #fce5cd
// Light Yellow           #fff2cc
// Light Green	          #d9ead3
// Light Cyan	            #d0e0e3
// Light Cornflower Blue	#c9daf8
// Light Purple	          #d9d2e9

/**
 * Returns whether or not the UI is currently within Apps Script scope
 * 
 * @return {boolean}  If UI is currently within Apps Script scope
 */
function canGetUi() {
  try {
    ui = SpreadsheetApp.getUi();
    buttons = ui.ButtonSet;
    return true;
  } catch (e) {
    Logger.log(`WARNING: Cannot get UI in this environment (likely running script from Apps Script).`);
    return false;
  }
}

/**
 * Returns true or false based on whether or not "dev" variable is true, except when "dev" and "overrideDev" are both true and the user running the method is an admin, then the method will return false.
 * 
 * @return {boolean}
 */
function checkDev() {
  if (!dev) {
    return false;
  }
  if (overrideDev) {
    Logger.log('WARNING: Dev mode is currently overridden.');
    const activeUser = Session.getActiveUser();
    const activeUserEmail = activeUser.getEmail();
    const adminUsernames = [
      'shaseth',
      // 'nh-chrome',
    ];
    const org = '@isd271.org';
    const admins = adminUsernames.map(adminUsernames => `${adminUsernames}${org}`);

    if (admins.includes(activeUserEmail)) {
      return false;
    } else if (canGetUi()) {
      displayUserAlert('System Message', 'Script is currently under maintenance. Please come back later to test it out!');
      return true;
    } else {
      Logger.log('WARNING: Script currently under maintenance. Development mode turned on.');
      return true;
    }
  }
  if (canGetUi()) {
    displayUserAlert('System Message', 'Script is currently in development. Please come back later to test it out!');
    return true;
  } else {
    Logger.log('WARNING: Script currently under development. Check your settings and preferences before continuing.');
    return true;
  }
}

/**
 * Takes information from "New Student" and "Student Leavers" emails and adds/deletes rows in specified Sheet
 * ( this is the method that is run when you press "Run Script")
 * 
 * @return {undefined}
 */
function runScript() {
  if (checkDev()) {
    return;
  }
  if (!canGetUi()) {
    setDefaultConfigSettings();
  } else {
    let confirmation = getUserInput('button', 'System alert', 'Make sure that you have setup the script correctly before you press OK to continue', buttons.OK_CANCEL).toString().toLowerCase();
    if (confirmation != 'ok') {
      displayUserCancelledScript();
    }
  }

  const labelName = globals.getProperty('inputLabelName');
  const processedLabelName = globals.getProperty('outputLabelName');
  
  const spreadsheet = SpreadsheetApp.openById(sheetID);
  const sheet = spreadsheet.getSheetByName(sheetName);

  // Search for existing label, if it doesn't already exist then create it
  let label = GmailApp.getUserLabelByName(labelName);
  if (!label) {
    Logger.log(`WARNING: Input Label "${labelName}" does not exist in Gmail. Creating label.`)
    Logger.log(`WARNING: Make sure emails are assigned the input label in Gmail before running this script.`)
    GmailApp.createLabel(labelName);
  }
  let processedLabel = GmailApp.getUserLabelByName(processedLabelName);
  if (!processedLabel) {
    Logger.log(`WARNING: Output Label "${labelName}" does not exist in Gmail. Creating label.`)
    GmailApp.createLabel(processedLabelName);
  }

  const threads = GmailApp.search(`label:"${labelName}" -label:"${processedLabelName}"`);

  threads.forEach(thread => {
    const messages = thread.getMessages(); 
    let threadProcessed = false;

    messages.forEach(message => {
      const rawBody = message.getPlainBody();
      const body = stripEmailThreads(rawBody);

      // Skip any replies/emails that are empty (an attachment, blank body text, etc...)
      if (!body) return;
      
      // Split email body into "New Students" section and "Student Leavers" section
      // Looks for headings like "Student Leavers", "Leavers", "Leaving Students", etc.
      const leaverSplitRegex = /(?:Student\s+Leavers|Leavers|Leaving\s+Students)/i;
      const parts = body.split(leaverSplitRegex);
      
      const newStudentsBody = parts[0]; // Text BEFORE the leavers heading
      const leaversBody    = parts.length > 1 ? parts[1] : ""; // Text AFTER the leavers heading

      // New Students
      if (newStudentsBody) {
        parseSection(sheet, newStudentsBody, "upsert");
        threadProcessed = true;
      }
      
      // Student Leavers
      if (leaversBody) {
        parseSection(sheet, leaversBody, "delete");
        threadProcessed = true;
      }
    });
    
    if (skipOutput) {
      Logger.log(`SKIPPING OUTPUT as configured by User`)
    }

    if (threadProcessed && skipOutput === false) {
      thread.addLabel(processedLabel);
      if (label) {
        thread.removeLabel(label);
      }
    }
  });
}

/** 
 * Method to set up global configurations (variables)
 * (this is the method that is run when the "Setup" button is pressed on the Google Sheet)
 * 
 * @return {undefined}
 */
function setup() {
  if (checkDev()) {
    return;
  }
  if (!canGetUi()) {
    setDefaultConfigSettings();
    Logger.log('WARNING: "setup()" cannot get UI; setting configurations to defaults.');
    return;
  }
  if (!promptUserConfigSettings()) {
    displayUserCancelledScript();
    return;
  }
}

/** 
 * Tutorial method for ease-of-use on Sheet. Pulls HTML from "howToUse.html" file.
 * (this is the method that is run when the "How to use" button is pressed on the Google Sheet)
 * 
 * @return {undefined}
 */
function howToUse() {
  if (checkDev() || !canGetUi()) {
    return;
  }
  const htmlOutput = HtmlService.createHtmlOutputFromFile('howToUse').setTitle('Script Guide');
  SpreadsheetApp.getUi().showSidebar(htmlOutput);
  return;
}

/**
 * Parses relevant information from the given text. It either inserts/upserts new information
 * or it deletes existing information, depending on the given action (e.g. parseSection(sheetID, "Student updates: ... ", "upsert");).
 * 
 * @param {Sheet}  sheet        The given Google Sheet
 * @param {string} sectionText  The text to be parsed
 * @param {string} action       The action to be taken on the Sheet
 * 
 * @return {undefined}
 */
function parseSection(sheet, sectionText, action) {
  const startDateMatches    = [...sectionText.matchAll(/Start [D|d]ate:\s*(.*)/g)];
  const studentNameMatches  = [...sectionText.matchAll(/Student [N|n]ame:\s*(.*)/g)];
  const teacherGradeMatches = [...sectionText.matchAll(/Teacher\/Grade:\s*([^\/]+)\/(.*)/gi)];
  // const comingFromMatches   = [...sectionText.matchAll(/Coming [F|f]rom:\s*(.*)/g)];
  
  for (let j = 0; j < studentNameMatches.length; j++) {
    let rawName = cleanString(studentNameMatches[j][1]);
    let rawDate = startDateMatches[j] ? cleanString(startDateMatches[j][1]) : "";
    
    let teacher = "";
    let grade   = "";
    if (teacherGradeMatches[j]) {
      teacher = cleanString(teacherGradeMatches[j][1]);
      let rawGrade = cleanString(teacherGradeMatches[j][2]);
      if (/\b(kg|kindergarten|k)\b/i.test(rawGrade)) {
        grade = "K";
      } else {
        const gradeMatch = rawGrade.match(/\b\d+(?:st|nd|rd|th)?\b/i);
        grade = gradeMatch ? gradeMatch[0] : rawGrade.replace(/grade/gi, "").trim();
      }
    }

    /* let rawComingFrom = comingFromMatches[j] ? cleanString(comingFromMatches[j][1]) : "";
    let comingFromStatus = "no";
    if (rawComingFrom && !/^(no\s*where|n\/?a|none|\s*)$/i.test(rawComingFrom)) {
      comingFromStatus = "yes";
    } */

    let formattedDate = formatDate(rawDate);
    let nameParts = rawName.split(/\s+/);
    let firstName = nameParts.shift() || "";
    let lastName  = nameParts.join(" ") || "";

    if (firstName && lastName) {
      if (action === "upsert") {
        upsertStudentRow(sheet, {
          startDate: formattedDate,
          firstName: firstName,
          lastName: lastName,
          grade: grade,
          teacher: teacher,
          // comingFrom: comingFromStatus,
        });
      } else if (action === "delete") {
        deleteStudentRow(sheet, firstName, lastName);
      }
    }
  }
}

/**
 * Strips the given String of all bullet points (*), non-breaking spaces, asterisks, tabs, and extra whitespace.
 * 
 * @param  {string} str  The given String to be "cleaned"
 * 
 * @return {string} str  The "cleaned" String value
 */
function cleanString(str) {
  if (!str) return "";
  return str
    .replace(/^[\s*\-\u2022\u25CF]+/g, "") // Removes leading bullets (*, -, •), asterisks, and tabs
    .replace(/[\*\t]/g, "")                // Removes embedded asterisks or tabs
    .trim();
}

/**
 * Searches the sheet for an existing entry by First Name and Last Name
 * Updates only non-empty fields if found, or appends a new row if not found.
 * 
 * @param {Sheet}  sheet    The given Google Sheet
 * @param {object} student  The given student formatted as Object; (e.g. {startDate, firstName, lastName, etc..})
 * 
 * @return {undefined}
 */
function upsertStudentRow(sheet, student) {
  const data = sheet.getDataRange().getValues();
  let existingRowIndex = -1;

  // Search rows for matching First Name (Col 2 / Index 1) and Last Name (Col 3 / Index 2)
  for (let i = 1; i < data.length; i++) {
    const sheetFirstName = String(data[i][1]).trim().toLowerCase();
    const sheetLastName  = String(data[i][2]).trim().toLowerCase();
    
    if (sheetFirstName === student.firstName.toLowerCase() && 
        sheetLastName  === student.lastName.toLowerCase()) {
      existingRowIndex = i + 1; // 1-based row index for Apps Script
      break;
    }
  }

  if (existingRowIndex !== -1) {
    // Overwrite only fields that were explicitly provided in the update
    if (student.startDate)  sheet.getRange(existingRowIndex, 1).setValue(student.startDate); // Col 1: Start Date
    if (student.grade)      sheet.getRange(existingRowIndex, 4).setValue(student.grade);     // Col 4: Grade
    if (student.teacher)    sheet.getRange(existingRowIndex, 5).setValue(student.teacher);   // Col 5: Teacher
    // if (student.comingFrom) sheet.getRange(existingRowIndex, 12).setValue(student.comingFrom);

    Logger.log(`Updated existing row #${existingRowIndex} for ${student.firstName} ${student.lastName}`);
  } else {
    // Insert new row with new fields and pre-set data filled
    const newRowData = [
      student.startDate,  // Column A
      student.firstName,  // Column B
      student.lastName,   // Column C
      student.grade,      // etc...
      student.teacher,
      'no',
      'no',
      'no',
      'no',
      'no',
      'no',
      // student.comingFrom,
    ];

    // Append student data
    sheet.appendRow(newRowData);
    Logger.log(`APPENDED new row for ${student.firstName} ${student.lastName}`);

    // Highlight/border if specified
    const newRowIndex = sheet.getLastRow();
    const newRowRange = sheet.getRange(newRowIndex, 1, 1, newRowData.length);
    if (highlightRows) {
      newRowRange.setBackground(highlightColor); // Light Red 3
      Logger.log(`HIGHLIGHTED row for ${student.firstName} ${student.lastName}`);
    }
    if (addBorders) {
      newRowRange.setBorder(true, true, true, true, true, true, "black", SpreadsheetApp.BorderStyle.SOLID);
      Logger.log(`BORDERED row for ${student.firstName} ${student.lastName}`);
    }
  }
}

/**
 * Converts long date strings (e.g., "Tuesday, September 23rd", "Sept 30th 2026")
 * into short M/D/YY format (e.g., "9/23/26").
 * 
 * @param  {string} dateStr     Date given in String format to be formatted to the correct syntax
 * 
 * @return {string} parsedDate  The formatted Date String
 */
function formatDate(dateStr) {
  if (!dateStr) return "";
  
  // Strip ordinal suffixes (1st, 2nd, 3rd, 4th)
  let cleaned = dateStr.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
  
  // Remove day-of-week names (e.g., "Tuesday,", "Wednesday")
  cleaned = cleaned.replace(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)[,\s]*/i, "");
  
  // Ensure a 4-digit year exists in the string (e.g. "September 23" -> "September 23, 2026")
  const currentYear = new Date().getFullYear();
  if (!/\b\d{4}\b/.test(cleaned)) {
    cleaned += `, ${currentYear}`;
  }
  
  // Parse date and format as M/d/yy
  let parsedDate = new Date(cleaned);
  if (isNaN(parsedDate.getTime())) return dateStr; // fallback to raw string if unparseable
  
  // Return formatted date string using script timezone
  return Utilities.formatDate(parsedDate, Session.getScriptTimeZone(), "M/d/yy");
}

/**
 * Searches for a student by First and Last name and deletes their row from the Sheet.
 * 
 * @param {Sheet}   sheet      The specified Sheet to make changes to
 * @param {string}  firstName  First name of student
 * @param {string}  lastName   Last name of student
 * 
 * @return {undefined}
 */
function deleteStudentRow(sheet, firstName, lastName) {
  const data = sheet.getDataRange().getValues();
  
  // Search from bottom to top so row deletions don't shift unsearched indices
  for (let i = data.length - 1; i >= 1; i--) {
    const sheetFirstName = String(data[i][1]).trim().toLowerCase();
    const sheetLastName  = String(data[i][2]).trim().toLowerCase();
    
    if (sheetFirstName === firstName.toLowerCase() && 
        sheetLastName  === lastName.toLowerCase()) {
      sheet.deleteRow(i + 1); // 1-based index
      Logger.log(`DELETED row #${i + 1} for Leaver: ${firstName} ${lastName}`);
      break;
    }
  }
}

/**
 * Strips everything from the email message that is quoted from previous emails in the thread,
 * leaving only the email content / reply content of the text. This method assumes that Gmail
 * threads will be quoted with the format "On {date} at {time} {person} <{personEmail}> wrote:"
 * 
 * (e.g. "On Sep 29, 2026 at 9:23AM Sam Haseth <shaseth@email.org> wrote:")
 * 
 * @param  {string} text  The given text to be stripped
 * 
 * @return {string} text  The stripped text
 */
function stripEmailThreads(text) {
  if (!text) return "";

  // Remove everything from the text starting at the thread header
  const captureThreadRegex = /(?:^|\n)(?:On\s+.*wrote:|From:.*|Sent:.*|>+).*/is;
  return text.split(captureThreadRegex)[0].trim();
}

/**
 * Display an alert dialogue box with the "OK" button to the user with a specified title and message
 * 
 * @param {string} title          The title for the dialogue box
 * @param {string} alertMessage   The message to be displayed in the dialogue box
 * 
 * @return {Button}
 */
function displayUserAlert(title, message) {
  if (!canGetUi()) {
    Logger.log(`WARNING: "displayUserAlert()" execution was stopped early because it cannot access UI in this environment.`);
    return;
  }
  if (title == null) {title = '';}
  if (message == null) {message = '';}
  return ui.alert(title, message, buttons.OK);
}

/**
 * Gather user input with a custom input dialogue box popup that allows for either text/button or button-only input
 * 
 * @param type    {string}    Type of box to show; either 'button' or 'text'; defaults to 'button'
 * @param title   {string}    Title for dialogue box
 * @param message {string}    Message to display in dialogue box
 * @param btnSet  {ButtonSet} ButtonSet to display in dialogue box; defaults to "OK_CANCEL"
 * 
 * @return        {mixed}     The button the user selects, the input they type in, or some representation of their input
 */
function getUserInput(type, title, prompt, buttons) {
  if (!canGetUi()) {
    Logger.log(`WARNING: "getUserInput()" closing early because it cannot access UI.`);
    return;
  }
  // Type defaults to button, defines whether or not an alert has a text input box
  if (type == null) {type = '';}
  // Default title to this string if nothing is given
  if (title == null) {title = '';}
  // Default message to this string if nothing is given
  if (prompt == null) {prompt = '';}
  // Default buttonSet to OK_CANCEL
  if (buttons == null) {buttons = ui.ButtonSet.OK_CANCEL;}

  if (type == 't' || type == 'text' || type == 'input' || type == 'i') {
    return ui.prompt(title, prompt, buttons);
  } else {
    return ui.alert(title, prompt, buttons);
  }
}

/**
 * Displays a small dialog window in the lower right corner of a Sheets editor that displays a message but does not suspend the script. Must be given a string message.
 * 
 * @param {string} message  The message to be shown to the user in the dialog box
 * 
 * @return {mixed}
 */
function displayToast(message = 'test') {
  console.log(typeof message);
  if (!typeof message == 'string') {
    Logger.log('ERROR: "displayToast()" given incorrectly formatted message. Message must be of type string.');
    return;
  } else {
    return SpreadsheetApp.getActiveSpreadsheet().toast(message);
  }
}

/**
 * Display a dialog box pop-up to the user that informs them the script has been cancelled and is no longer running.
 * 
 * @return {mixed}
 */
function displayUserCancelledScript() {
  if (!canGetUi()) {
      return Logger.log('WARNING: Script cancelled. User cancelled script execution.');
  } else {
    return displayUserAlert('Script cancelled', 'User cancelled script execution');
  }
}
