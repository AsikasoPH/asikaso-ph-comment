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

// Kinukuha ang email ng naka-login mula sa auth.js. Kung walang naka-login, null.
var currentUser = getCurrentUser();                   // example: "demo@asikaso.ph", or null
// Ang pangalan ng drawer na pinagsa-save ng ticks. Dahil kasama ang email sa pangalan, magkaiba ang drawer ng bawat account. Ito ang dahilan kaya hindi nagkakahalo ang checklist.
var storageKey = "asikaso_checklist_" + currentUser;  // a different key for each user

// Ang section na 'Log in to use the checklist'.
var needLoginBox = document.getElementById("need-login");
// Ang section ng mismong checklist.
var checklistBox = document.getElementById("checklist-area");
// querySelectorAll(".item") = kinukuha ang LAHAT ng checkbox na may class="item" (11). Listahan ito.
var checkboxes = document.querySelectorAll(".item");  // every checkbox in the list
// Ang 8 core lang (class="core"). Ito ang binibilang para sa progress.
var coreBoxes = document.querySelectorAll(".core");   // only the 8 main requirements

// Show the progress bar and the text "x of 8 ready"
// Binibilang kung ilan ang naka-tick at ina-update ang progress bar at text.
function updateProgress() {
  // Panimulang bilang: 0.
  var done = 0;
  // Isa-isang sinusuri ang bawat core checkbox.
  for (var i = 0; i < coreBoxes.length; i++) {
    // Kung naka-tick ito, dagdagan ang bilang ng 1.
    if (coreBoxes[i].checked) {
      done = done + 1;
    }
  }
  // Itinatakda ang haba ng progress bar.
  document.getElementById("bar").value = done;
  // Isinusulat ang text, hal. '3 of 8 ready'. Ang + ay pagdudugtong ng mga text.
  document.getElementById("progress-text").textContent = done + " of " + coreBoxes.length + " ready";
}

// Save the ticked boxes
// Sine-save ang mga naka-tick.
function saveChecklist() {
  // Walang lamang listahan (array). Dito iipunin ang mga naka-tick.
  var ticked = [];                                    // an empty list
  // Suriin ang lahat ng 11 checkbox.
  for (var i = 0; i < checkboxes.length; i++) {
    // Kapag naka-tick, idagdag ang value nito (hal. "birth").
    if (checkboxes[i].checked) {
      ticked.push(checkboxes[i].value);               // add the id, example "birth"
    }
  }
  // I-save ang listahan sa drawer ng user na ito. Halimbawa: ["birth","tin"].
  localStorage.setItem(storageKey, JSON.stringify(ticked));
  // Ina-update ang progress bar pagkatapos mag-save.
  updateProgress();
}

// Load the saved ticks of this user
// Binabalik ang naka-save na ticks pagbukas ng page.
function loadChecklist() {
  // Kunin ang naka-save na text, o null kung wala pa.
  var saved = localStorage.getItem(storageKey);       // text, or null if nothing is saved yet
  var ticked = [];
  // Kung may naka-save, gawing listahan ulit gamit ang JSON.parse.
  if (saved !== null) {
    ticked = JSON.parse(saved);                       // turn the text back into a list
  }
  // Para sa bawat checkbox, i-tick kung nasa naka-save na listahan.
  for (var i = 0; i < checkboxes.length; i++) {
    // indexOf gives -1 when the id is not in the list
    // indexOf = hanapin sa listahan. Kapag hindi -1, nangangahulugang nandoon ito, kaya true (naka-tick).
    checkboxes[i].checked = ticked.indexOf(checkboxes[i].value) !== -1;
  }
  updateProgress();
}

// Save every time a checkbox is clicked
// Para sa bawat checkbox, maglagay ng listener.
for (var i = 0; i < checkboxes.length; i++) {
  // Tuwing may na-tick o na-untick, tatakbo ang saveChecklist. Kaya awtomatiko ang pag-save; walang Save button.
  checkboxes[i].addEventListener("change", saveChecklist);
}

// Decide what to show: the checklist (logged in) or a "please log in" message
// Naka-login: ipakita ang checklist. Kung hindi, ipakita ang 'Log in' na mensahe.
if (currentUser !== null) {
  // Ipakita ang email ng user.
  document.getElementById("user-email").textContent = currentUser;
  needLoginBox.hidden = true;
  checklistBox.hidden = false;
  // Ilabas ang naka-save na ticks.
  loadChecklist();
} else {
  needLoginBox.hidden = false;
  checklistBox.hidden = true;
}
