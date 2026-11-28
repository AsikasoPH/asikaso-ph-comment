// auth.js
// A simple login system that uses localStorage.
//
// localStorage is a small storage space inside the user's browser. It keeps text
// even after the page is closed. We save two things in it:
//   1) "asikaso_users"        -> the list of all registered accounts
//   2) "asikaso_current_user" -> the email of the person who is logged in right now
//
// This file is loaded on EVERY page because the menu must know if someone is logged in.
//
// IMPORTANT (good to say during the defense):
//   This is a classroom demo. The accounts live only in this browser and the passwords
//   are saved as plain text, so it is NOT secure. A real website saves passwords on a
//   server, in a scrambled (hashed) form.

// ---------- Settings ----------
var USERS_KEY = "asikaso_users";
var CURRENT_KEY = "asikaso_current_user";

// A built-in account so the teacher can try the website quickly
var DEMO_EMAIL = "jofrancis@gwapo.ph";
var DEMO_PASSWORD = "jogwapo";

// ---------- Storage helpers ----------

// Get the list of all accounts. Each account looks like { email: "...", password: "..." }
function getUsers() {
  var saved = localStorage.getItem(USERS_KEY);   // text, or null if nothing is saved yet
  if (saved === null) {
    return [];                                   // no accounts yet: an empty list
  }
  return JSON.parse(saved);                      // turn the saved text back into a list
}

// Save the list of accounts
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));   // turn the list into text and save it
}

// Look for an account with this email. Gives the account, or null if not found.
function findUser(email) {
  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return users[i];
    }
  }
  return null;
}

// Who is logged in? Gives the email, or null if nobody is logged in.
function getCurrentUser() {
  return localStorage.getItem(CURRENT_KEY);
}

// Make sure the demo account exists
function createDemoAccount() {
  if (findUser(DEMO_EMAIL) === null) {
    var users = getUsers();
    users.push({ email: DEMO_EMAIL, password: DEMO_PASSWORD });   // add to the end of the list
    saveUsers(users);
  }
}

// ---------- Messages ----------

// Shows a message in the box with id="message". type is "error" or "success".
function showMessage(text, type) {
  var box = document.getElementById("message");
  if (box) {
    box.textContent = text;
    box.className = "message " + type;
  }
}

// ---------- Menu: show Login or Logout ----------
function updateMenu() {
  var loggedIn = getCurrentUser() !== null;
  document.getElementById("nav-login").hidden = loggedIn;     // hide Login when logged in
  document.getElementById("nav-logout").hidden = !loggedIn;   // show Logout only when logged in
}

// ---------- Logout button ----------
document.getElementById("logout-btn").addEventListener("click", function () {
  localStorage.removeItem(CURRENT_KEY);     // forget who was logged in
  window.location.href = "index.html";      // go back to the home page
});

// ---------- Show / Hide password (login and sign up pages) ----------
var showPasswordBox = document.getElementById("show-password");   // the checkbox
if (showPasswordBox) {
  showPasswordBox.addEventListener("change", function () {
    // type="text" shows the letters, type="password" hides them
    var newType = "password";
    if (showPasswordBox.checked) {
      newType = "text";
    }
    document.getElementById("password").type = newType;
    var confirmInput = document.getElementById("confirm");        // only exists on the sign up page
    if (confirmInput) {
      confirmInput.type = newType;
    }
  });
}

// ---------- Sign up form (signup.html) ----------
var signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading when the form is sent

    // .trim() removes spaces at the start and end. .toLowerCase() makes the email small letters.
    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;

    // Check the answers one by one. "return" stops the function when there is a problem.
    if (password.length < 6) {
      showMessage("The password must have at least 6 characters.", "error");
      return;
    }
    if (password !== confirm) {
      showMessage("The two passwords do not match.", "error");
      return;
    }
    if (findUser(email) !== null) {
      showMessage("An account with this email already exists. Try logging in.", "error");
      return;
    }

    // Everything is correct: save the new account and log the user in
    var users = getUsers();
    users.push({ email: email, password: password });
    saveUsers(users);
    localStorage.setItem(CURRENT_KEY, email);
    window.location.href = "checklist.html";    // go to My Checklist
  });
}

// ---------- Login form (login.html) ----------
var loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;

    var user = findUser(email);                 // the saved account, or null
    if (user === null || user.password !== password) {
      showMessage("Wrong email or password.", "error");
      return;
    }

    localStorage.setItem(CURRENT_KEY, email);   // remember who is logged in
    window.location.href = "checklist.html";
  });
}

// ---------- Run when the page opens ----------
createDemoAccount();
updateMenu();
