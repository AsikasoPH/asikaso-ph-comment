// offices.js
// "Where to go" page: opens Google Maps with a search like "SSS branch Las Piñas".

var searchButton = document.getElementById("open-map");

searchButton.addEventListener("click", function () {
  var office = document.getElementById("office").value;            // example: "SSS branch"
  var place = document.getElementById("place").value;              // example: "Las Piñas"

  // encodeURIComponent makes the text safe to put inside a web address
  var url = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(office + " " + place);

  window.open(url, "_blank");                                      // open in a new tab
});
