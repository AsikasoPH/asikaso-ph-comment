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
// Variable (var) = lalagyan ng value. Ito ang 'pangalan' ng drawer sa localStorage na pinaglalagyan ng listahan ng lahat ng accounts. Mas madali kung nasa variable kaysa uulit-ulitin ang text.
var USERS_KEY = "asikaso_users";
// Pangalan ng drawer na nagsasabi kung sino ang naka-login ngayon (session).
var CURRENT_KEY = "asikaso_current_user";

// A built-in account so the teacher can try the website quickly
// Built-in na demo account. Ginagamit ito ng panelist para sumubok agad nang hindi nagsa-sign up.
var DEMO_EMAIL = "jofrancis@gwapo.ph";
// Password ng demo account. (Ipinapakita ito sa Login page.)
var DEMO_PASSWORD = "jogwapo";

// ---------- Storage helpers ----------

// Get the list of all accounts. Each account looks like { email: "...", password: "..." }
// Function = grupo ng code na may pangalan at pwedeng tawagin ulit. Ibinibigay nito ang listahan ng lahat ng accounts.
function getUsers() {
  // localStorage.getItem = kunin ang naka-save sa drawer. Text ito, o null kung wala pa.
  var saved = localStorage.getItem(USERS_KEY);   // text, or null if nothing is saved yet
  // if = tanong. Kung wala pang naka-save, magbibigay tayo ng walang laman na listahan [].
  if (saved === null) {
    return [];                                   // no accounts yet: an empty list
  }
  // Text lang ang kayang itago ng localStorage, kaya JSON.parse ang nagbabalik nito sa totoong listahan para magamit.
  return JSON.parse(saved);                      // turn the saved text back into a list
}

// Save the list of accounts
// Sine-save ang buong listahan ng accounts.
function saveUsers(users) {
  // setItem = i-save sa localStorage. JSON.stringify ang nagpapalit ng listahan sa text. Hindi ito nabubura kahit isara ang browser.
  localStorage.setItem(USERS_KEY, JSON.stringify(users));   // turn the list into text and save it
}

// Look for an account with this email. Gives the account, or null if not found.
// Hinahanap kung may account na may ganitong email. Ibibigay ang account, o null kung wala.
function findUser(email) {
  // Kinukuha ang listahan ng accounts.
  var users = getUsers();
  // for loop = inuulit ang bawat account sa listahan, isa-isa (i = 0, 1, 2 ...).
  for (var i = 0; i < users.length; i++) {
    // === ay 'eksaktong pareho'. Kapag pareho ang email, ibibigay ang account na iyon.
    if (users[i].email === email) {
      return users[i];
    }
  }
  // Walang nahanap na account.
  return null;
}

// Who is logged in? Gives the email, or null if nobody is logged in.
// Tinitingnan kung sino ang naka-login. Ibinibigay ang email o null.
function getCurrentUser() {
  return localStorage.getItem(CURRENT_KEY);
}

// Make sure the demo account exists
// Sinisiguro na laging may demo account.
function createDemoAccount() {
  // Kapag wala pang demo account sa listahan, gagawa tayo.
  if (findUser(DEMO_EMAIL) === null) {
    // Kunin ang listahan.
    var users = getUsers();
    // push = idagdag sa dulo ng listahan. Ang { email, password } ay isang object (isang account).
    users.push({ email: DEMO_EMAIL, password: DEMO_PASSWORD });   // add to the end of the list
    // I-save ulit ang listahan na may demo account.
    saveUsers(users);
  }
}

// ---------- Messages ----------

// Shows a message in the box with id="message". type is "error" or "success".
// Nagpapakita ng error o success na mensahe. text = ang mensahe; type = "error" (pula) o "success" (berde).
function showMessage(text, type) {
  // document.getElementById = hanapin sa page ang elemento na may id="message" (ang <p id="message">).
  var box = document.getElementById("message");
  // Kung nahanap ang box (hindi lahat ng page ay may message box).
  if (box) {
    // Inilalagay ang mensahe sa loob ng box.
    box.textContent = text;
    // Itinatakda ang class para magkaroon ng kulay (CSS: .message.error o .message.success).
    box.className = "message " + type;
  }
}

// ---------- Menu: show Login or Logout ----------
// Pinapalitan ang menu: Login kung walang naka-login, Logout kung mayroon.
function updateMenu() {
  // !== null = may naka-login. Ang resulta ay true o false.
  var loggedIn = getCurrentUser() !== null;
  // hidden = true ay itatago ang elemento. Itinatago ang Login kapag naka-login.
  document.getElementById("nav-login").hidden = loggedIn;     // hide Login when logged in
  // Kabaligtaran: ipinapakita ang Logout kapag naka-login lang. Ang ! ay 'hindi'.
  document.getElementById("nav-logout").hidden = !loggedIn;   // show Logout only when logged in
}

// ---------- Logout button ----------
// addEventListener = hintayin ang isang pangyayari (event). Kapag na-click ang Logout button, tatakbo ang function sa loob.
document.getElementById("logout-btn").addEventListener("click", function () {
  // removeItem = burahin ang drawer. Ang pagbura ng 'current user' = logout. Hindi nabubura ang account o checklist.
  localStorage.removeItem(CURRENT_KEY);     // forget who was logged in
  // Dadalhin ang user sa Home page.
  window.location.href = "index.html";      // go back to the home page
});

// ---------- Show / Hide password (login and sign up pages) ----------
// SHOW/HIDE PASSWORD: kinukuha ang checkbox na may id="show-password". Wala ito sa ibang pages kaya maaaring null.
var showPasswordBox = document.getElementById("show-password");   // the checkbox
// Gagana lang ito kapag may checkbox sa page (Login at Sign up lang).
if (showPasswordBox) {
  // Event na 'change' = kapag na-tick o na-untick ang checkbox.
  showPasswordBox.addEventListener("change", function () {
    // type="text" shows the letters, type="password" hides them
    // Default: nakatago ang password.
    var newType = "password";
    // checked = true kapag naka-tick. Kapag naka-tick, "text" ang type para makita ang password.
    if (showPasswordBox.checked) {
      newType = "text";
    }
    // Binabago ang type attribute ng password input. Iyan ang buong trick ng Show/Hide.
    document.getElementById("password").type = newType;
    // Sa Sign up page lang may 'confirm' na password field. Kapag meron, pareho rin itong babaguhin.
    var confirmInput = document.getElementById("confirm");        // only exists on the sign up page
    if (confirmInput) {
      confirmInput.type = newType;
    }
  });
}

// ---------- Sign up form (signup.html) ----------
// SIGN UP: kinukuha ang form na may id="signup-form".
var signupForm = document.getElementById("signup-form");
// Gagana lang sa signup.html.
if (signupForm) {
  // Tatakbo kapag pinindot ang Sign up button. Ang 'event' ay impormasyon tungkol sa pangyayari.
  signupForm.addEventListener("submit", function (event) {
    // Pinipigilan ang default na gawi ng form (pag-reload ng page). Tayo ang bahala sa pagsusuri.
    event.preventDefault();   // stop the page from reloading when the form is sent

    // .trim() removes spaces at the start and end. .toLowerCase() makes the email small letters.
    // value = ang tina-type ng user. trim() = tanggal ang espasyo sa dulo. toLowerCase() = maliit na letra lahat, kaya pareho na ang 'Juan@Mail.com' at 'juan@mail.com'.
    var email = document.getElementById("email").value.trim().toLowerCase();
    // Kinukuha ang password na tina-type.
    var password = document.getElementById("password").value;
    // Kinukuha ang inulit na password.
    var confirm = document.getElementById("confirm").value;

    // Check the answers one by one. "return" stops the function when there is a problem.
    // VALIDATION: kapag kulang sa 6 characters, error ang ipapakita. Ang return ay tumitigil sa function para hindi magpatuloy.
    if (password.length < 6) {
      showMessage("The password must have at least 6 characters.", "error");
      return;
    }
    // !== = hindi pareho. Hindi tumugma ang dalawang password.
    if (password !== confirm) {
      showMessage("The two passwords do not match.", "error");
      return;
    }
    // Kapag may account na sa email na ito, hindi na pwedeng gumawa ulit (walang duplicate).
    if (findUser(email) !== null) {
      showMessage("An account with this email already exists. Try logging in.", "error");
      return;
    }

    // Everything is correct: save the new account and log the user in
    // Walang error: kunin ang listahan ng accounts.
    var users = getUsers();
    // Idinadagdag ang bagong account sa listahan.
    users.push({ email: email, password: password });
    // I-save ang listahan sa localStorage.
    saveUsers(users);
    // Naka-login na agad ang bagong user. Isinulat ang email sa 'current user' (ito ang session).
    localStorage.setItem(CURRENT_KEY, email);
    // Dadalhin sa My Checklist page.
    window.location.href = "checklist.html";    // go to My Checklist
  });
}

// ---------- Login form (login.html) ----------
// LOGIN: kinukuha ang form na may id="login-form".
var loginForm = document.getElementById("login-form");
// Gagana lang sa login.html.
if (loginForm) {
  // Tatakbo kapag pinindot ang Login button.
  loginForm.addEventListener("submit", function (event) {
    // Pigilan ang reload ng page.
    event.preventDefault();

    // Kunin ang email (maliit na letra, walang espasyo).
    var email = document.getElementById("email").value.trim().toLowerCase();
    // Kunin ang password.
    var password = document.getElementById("password").value;

    // Hanapin ang account sa listahan.
    var user = findUser(email);                 // the saved account, or null
    // Kung walang account O mali ang password (|| = o), error. Iisang mensahe lang para hindi malaman kung alin ang mali.
    if (user === null || user.password !== password) {
      showMessage("Wrong email or password.", "error");
      return;
    }

    // Tama ang login. Isinusulat ang email sa 'current user'.
    localStorage.setItem(CURRENT_KEY, email);   // remember who is logged in
    // Dadalhin sa My Checklist.
    window.location.href = "checklist.html";
  });
}

// ---------- Run when the page opens ----------
// Tumatakbo ito pagbukas ng bawat page: tiyakin na may demo account.
createDemoAccount();
// Ipakita ang tamang menu (Login o Logout). Tumatakbo rin ito sa bawat page.
updateMenu();
