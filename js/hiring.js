// hiring.js
// Search box for the hiring notices.
// Idea: when the user types, we hide every job card that does not contain the typed word.

// Kinukuha ang search input (id="search").
var searchBox = document.getElementById("search");
// Kinukuha ang lahat ng job cards (class="job").
var jobs = document.querySelectorAll(".job");        // all the job cards

// Event na 'input' = tuwing may tina-type o binubura sa search box.
searchBox.addEventListener("input", function () {
  // Ang tina-type ng user, sa maliit na letra para hindi mahalaga ang malaki o maliit.
  var word = searchBox.value.toLowerCase();          // what the user typed, in small letters
  // Bilang ng cards na ipapakita.
  var shown = 0;                                     // how many cards are still visible

  // Isa-isang sinusuri ang bawat job card.
  for (var i = 0; i < jobs.length; i++) {
    // Lahat ng text sa loob ng card (position, kompanya, lugar).
    var text = jobs[i].textContent.toLowerCase();    // all the text inside this card
    // Kapag nasa text ang tina-type, ipakita ang card; kung wala, itago.
    if (text.indexOf(word) !== -1) {                 // found the word
      jobs[i].hidden = false;
      shown = shown + 1;
    } else {
      jobs[i].hidden = true;
    }
  }

  // If nothing matches, show a short message
  // Kinukuha ang mensahe 'no results'.
  var empty = document.getElementById("no-results");
  // Kapag walang card na ipinakita, ipapakita ang mensahe.
  if (shown === 0) {
    empty.textContent = "No hiring notices match.";
  } else {
    empty.textContent = "";
  }
});
