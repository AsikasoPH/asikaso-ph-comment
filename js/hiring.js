// hiring.js
// Search box for the hiring notices.
// Idea: when the user types, we hide every job card that does not contain the typed word.

var searchBox = document.getElementById("search");
var jobs = document.querySelectorAll(".job");        // all the job cards

searchBox.addEventListener("input", function () {
  var word = searchBox.value.toLowerCase();          // what the user typed, in small letters
  var shown = 0;                                     // how many cards are still visible

  for (var i = 0; i < jobs.length; i++) {
    var text = jobs[i].textContent.toLowerCase();    // all the text inside this card
    if (text.indexOf(word) !== -1) {                 // found the word
      jobs[i].hidden = false;
      shown = shown + 1;
    } else {
      jobs[i].hidden = true;
    }
  }

  // If nothing matches, show a short message
  var empty = document.getElementById("no-results");
  if (shown === 0) {
    empty.textContent = "No hiring notices match.";
  } else {
    empty.textContent = "";
  }
});
