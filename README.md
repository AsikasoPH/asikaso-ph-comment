# ASIKASO PH

A simple guide for first-time jobseekers in the Philippines.
Plain HTML, CSS and JavaScript. No frameworks, no database, no server.

## Folder structure (upload ALL of these and keep the folders)

```
asikaso-site/
├── index.html            Home
├── requirements.html     SSS, PhilHealth, Pag-IBIG, TIN, NBI, etc.
├── hiring.html           Hiring notices + search box
├── offices.html          Where to go (opens Google Maps)
├── free-docs.html        RA 11261 checker
├── login.html            Login (with Show password)
├── signup.html           Create account (with Show password)
├── checklist.html        My Checklist (logged-in users only)
├── references.html       Resource documentation
├── css/style.css         One stylesheet for every page
├── js/
│   ├── auth.js           sign up, login, logout, show/hide password, menu
│   ├── checklist.js      loads and saves the checklist per user
│   ├── hiring.js         search box for hiring notices
│   ├── offices.js        opens Google Maps
│   └── free-docs.js      RA 11261 checker
└── images/logo.png
```

## How the login works (localStorage)

localStorage is a small storage space inside the browser. It keeps text even after the page is closed.

| Key in localStorage | What it stores |
|---|---|
| `asikaso_users` | The list of all registered accounts, like `[{email, password}, ...]` |
| `asikaso_current_user` | The email of the person who is logged in right now |
| `asikaso_checklist_<email>` | The ticked checklist items of that account, like `["birth","tin"]` |

- **Sign up** (`signup.html`): checks the form, saves the new account in `asikaso_users`, logs the user in.
- **Login** (`login.html`): looks for the email in `asikaso_users` and compares the password.
- **Checklist** (`checklist.html`): saves the ticks under the key of the logged-in email,
  so different accounts on the same browser have separate checklists.
- **Logout**: removes `asikaso_current_user`.
- **Demo account** (created automatically): `demo@asikaso.ph` / `demo1234`
- **Show password**: a checkbox that changes the input `type` between `password` and `text`.

You can see the saved data in the browser: press F12, open **Application** (Chrome/Edge) or
**Storage** (Firefox), then **Local Storage**.

## Things to say during the defense

- The accounts and checklists are saved only in the browser of the person using the site.
  They do not sync to another browser or device, and clearing the browser data deletes them.
- Passwords are saved as plain text, so this is NOT secure. It is a classroom demo.
  A real website keeps accounts on a server and saves passwords in a scrambled (hashed) form.
- There is no "forgot password" page, because resetting a password safely needs a server
  that can send emails.

## Browser cache ("?v=3")

Every page loads its files like `js/auth.js?v=3`. Browsers keep old copies of .js and .css files.
**Whenever you change a .js or .css file, change the number in every page (v=4, v=5, ...)**
so everyone downloads the new file. On your own computer you can also press Ctrl + Shift + R.

## Uploading

Upload everything inside the folder to your hosting, keeping the folders (`css`, `js`, `images`).
`index.html` must be at the top level.

## Test checklist

1. Open `signup.html`, create an account, tick some boxes in My Checklist, refresh: the ticks stay.
2. Click Logout, then log in with `demo@asikaso.ph` / `demo1234`: the checklist is empty (separate account).
3. Log in again with your own account: your ticks are back.
4. Click every link once to make sure there are no broken links (the rubric says "no blind links").
