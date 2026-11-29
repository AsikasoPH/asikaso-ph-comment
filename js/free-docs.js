// free-docs.js
// RA 11261 checker: the person must tick all three boxes to qualify.

// Kinukuha ang button na 'Check my result'.
var checkButton = document.getElementById("check-btn");

// Tatakbo kapag na-click ang button.
checkButton.addEventListener("click", function () {
  // checked = true kapag naka-tick ang checkbox, at false kung hindi.
  var filipino = document.getElementById("q1").checked;   // true if ticked
  var firstJob = document.getElementById("q2").checked;
  var resident = document.getElementById("q3").checked;
  // Ang <p> kung saan ilalagay ang resulta.
  var result = document.getElementById("result");

  // && = 'at'. Dapat TRUE ang lahat ng tatlo para mag-qualify.
  if (filipino && firstJob && resident) {
    result.textContent = "It looks like you qualify. You can ask for the free government documents. Confirm the process with the agency.";
    // Berde ang kulay (CSS .message.success).
    result.className = "message success";
  // Kapag may kulang, ito ang tatakbo.
  } else {
    result.textContent = "Not complete yet. All three boxes must be ticked.";
    // Pula ang kulay (CSS .message.error).
    result.className = "message error";
  }
});
