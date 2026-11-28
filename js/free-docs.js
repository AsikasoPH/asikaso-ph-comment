// free-docs.js
// RA 11261 checker: the person must tick all three boxes to qualify.

var checkButton = document.getElementById("check-btn");

checkButton.addEventListener("click", function () {
  var filipino = document.getElementById("q1").checked;   // true if ticked
  var firstJob = document.getElementById("q2").checked;
  var resident = document.getElementById("q3").checked;
  var result = document.getElementById("result");

  if (filipino && firstJob && resident) {
    result.textContent = "It looks like you qualify. You can ask for the free government documents. Confirm the process with the agency.";
    result.className = "message success";
  } else {
    result.textContent = "Not complete yet. All three boxes must be ticked.";
    result.className = "message error";
  }
});
