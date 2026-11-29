// offices.js
// "Where to go" page: opens Google Maps with a search like "SSS branch Las Piñas".

// Kinukuha ang button na 'Open in Google Maps'.
var searchButton = document.getElementById("open-map");

// Kapag na-click ang button, tatakbo ang function sa loob.
searchButton.addEventListener("click", function () {
  // Kinukuha ang napiling office sa dropdown.
  var office = document.getElementById("office").value;            // example: "SSS branch"
  // Kinukuha ang lugar na tina-type ng user.
  var place = document.getElementById("place").value;              // example: "Las Piñas"

  // encodeURIComponent makes the text safe to put inside a web address
  // Binubuo ang Google Maps address. Ang encodeURIComponent ay ginagawang ligtas ang mga espasyo at espesyal na character sa address (hal. 'Las Piñas').
  var url = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(office + " " + place);

  // window.open = magbubukas ng bagong tab gamit ang url.
  window.open(url, "_blank");                                      // open in a new tab
});
