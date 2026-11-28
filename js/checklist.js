// checklist.js
// The "My Checklist" page. Only logged-in users can see it.
// The ticked items are saved in localStorage, and the saved data is tied to the
// logged-in email. That way, two accounts on the same browser have separate checklists.
//
// Example of what is saved:
//     key:   "asikaso_checklist_demo@asikaso.ph"
//     value: ["birth","tin"]       (the ids of the ticked items)
//
// getCurrentUser() comes from auth.js, which is loaded before this file.

var currentUser = getCurrentUser();                   // example: "demo@asikaso.ph", or null
var storageKey = "asikaso_checklist_" + currentUser;  // a different key for each user

var needLoginBox = document.getElementById("need-login");
var checklistBox = document.getElementById("checklist-area");
var checkboxes = document.querySelectorAll(".item");  // every checkbox in the list
var coreBoxes = document.querySelectorAll(".core");   // only the 8 main requirements

// Show the progress bar and the text "x of 8 ready"
function updateProgress() {
  var done = 0;
  for (var i = 0; i < coreBoxes.length; i++) {
    if (coreBoxes[i].checked) {
      done = done + 1;
    }
  }
  document.getElementById("bar").value = done;
  document.getElementById("progress-text").textContent = done + " of " + coreBoxes.length + " ready";
}

// Save the ticked boxes
function saveChecklist() {
  var ticked = [];                                    // an empty list
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      ticked.push(checkboxes[i].value);               // add the id, example "birth"
    }
  }
  localStorage.setItem(storageKey, JSON.stringify(ticked));
  updateProgress();
}

// Load the saved ticks of this user
function loadChecklist() {
  var saved = localStorage.getItem(storageKey);       // text, or null if nothing is saved yet
  var ticked = [];
  if (saved !== null) {
    ticked = JSON.parse(saved);                       // turn the text back into a list
  }
  for (var i = 0; i < checkboxes.length; i++) {
    // indexOf gives -1 when the id is not in the list
    checkboxes[i].checked = ticked.indexOf(checkboxes[i].value) !== -1;
  }
  updateProgress();
}

// Save every time a checkbox is clicked
for (var i = 0; i < checkboxes.length; i++) {
  checkboxes[i].addEventListener("change", saveChecklist);
}

// Decide what to show: the checklist (logged in) or a "please log in" message
if (currentUser !== null) {
  document.getElementById("user-email").textContent = currentUser;
  needLoginBox.hidden = true;
  checklistBox.hidden = false;
  loadChecklist();
} else {
  needLoginBox.hidden = false;
  checklistBox.hidden = true;
}
