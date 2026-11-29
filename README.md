# ASIKASO PH

> Gabay para sa mga first-time jobseeker sa Pilipinas. Libre, bukas sa lahat, at gawa sa simpleng HTML, CSS at JavaScript.

Para ito sa mga groupmates na magbabasa sa phone bago ang final defense. Walang kailangang alam sa coding. Basahin lang nang paisa-isang section.

**Repo:** `AsikasoPH/AsikasoPH.github.io`
**Subject:** ITE 105 - Web Application and Design (Mr. Jofrancis Gregorio)
**Group:** BSIS 2 - 01 GROUP 5, Dr. Filemon C. Aguilar Memorial College of Las Piñas

---

## 1. Project Overview

### Ano ang Asikaso PH?
Isa itong website na gabay para sa mga fresh graduate at first-time jobseeker. Ipinapaliwanag dito kung paano kumuha ng mga karaniwang requirement sa trabaho, tulad ng:

- PSA Birth Certificate
- TIN
- SSS
- PhilHealth
- Pag-IBIG
- NBI Clearance
- Transcript of Records
- Occupational Permit

Ang nilalaman ay batay sa blog ng PSAHelpline.ph (Jan 20, 2023).

### Ano ang purpose?
- Para hindi malito ang first-timer kung ano ang uunahin at saan pupunta.
- Bukas ito sa lahat. Hindi kailangan ng login para magbasa.
- Ang login ay para lang sa **My Checklist**, kung saan nase-save kung aling mga dokumento ang meron na siya.

### Anong features ang meron?
- **Requirements:** step-by-step kung paano kunin ang bawat dokumento.
- **Hiring:** sample na hiring notices, may search box.
- **Where to go:** pumili ng opisina at lugar, tapos magbubukas ang Google Maps.
- **Free documents:** tool na nagche-check kung qualified sa RA 11261 (libreng dokumento para sa first-time jobseeker).
- **My Checklist:** may progress bar at naka-save ang ticks (kailangan ng login).
- **Login, Sign up, Show/Hide password.**
- **References:** listahan ng pinagkunan, nakaayos ayon sa alphabet.

### Tech stack
- **HTML:** ang istruktura ng page (heading, link, form, button).
- **CSS:** ang itsura (kulay, spacing, layout). Isang file lang (`style.css`) para pare-pareho ang lahat ng page.
- **JavaScript:** ang pagkilos ng page (login, checklist, search). Walang framework.
- **localStorage:** ang maliit na storage sa loob ng browser. Dito nase-save ang accounts at checklist. **Walang database at walang server.**
- **Hosting:** Vercel, mula sa GitHub repo.

---

## 2. Folder at File Structure

```
AsikasoPH.github.io/
├── index.html
├── requirements.html
├── hiring.html
├── offices.html
├── free-docs.html
├── login.html
├── signup.html
├── checklist.html
├── references.html
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   ├── checklist.js
│   ├── hiring.js
│   ├── offices.js
│   └── free-docs.js
└── images/
    └── logo.png
```

### Mga HTML page
- **`index.html`:** Home page. May maikling paliwanag, mga link sa ibang pages, at paliwanag kung bakit may login.
- **`requirements.html`:** Ang pinakamahabang page. May 11 requirement (8 pangunahin, 3 kung kailangan lang). May jump links sa taas para tumalon sa gusto mong dokumento.
- **`hiring.html`:** Apat na sample na hiring notice (may label na "Sample only"). May search box na kumakausap sa `hiring.js`.
- **`offices.html`:** Pumili ng opisina (hal. SSS), i-type ang lugar, at magbubukas ang Google Maps. Hawak ito ng `offices.js`.
- **`free-docs.html`:** Tatlong checkbox na tanong para malaman kung qualified sa RA 11261. Hawak ito ng `free-docs.js`.
- **`login.html`:** Form para mag-login. May Show password at demo account.
- **`signup.html`:** Form para gumawa ng account (email, password, ulit na password) na may Show password.
- **`checklist.html`:** Ang My Checklist. Makikita lang ang listahan kung naka-login. Hawak ito ng `checklist.js`.
- **`references.html`:** Listahan ng pinagkunan ng impormasyon (resource documentation), nakaayos ayon sa alphabet.

### CSS
- **`css/style.css`:** Ang nag-iisang stylesheet ng buong site. Dito galing ang kulay (blue), laki ng letra, menu, kahon (card), button, form, checklist, at ang pag-aayos para sa phone (media query).

### JavaScript (`js/`)
- **`auth.js`:** Ang utak ng login system. Hawak nito ang Sign up, Login, Logout, Show/Hide password, demo account, at kung Login o Logout ang lalabas sa menu. Kasama ito sa **lahat** ng page.
- **`checklist.js`:** Naglo-load at nagse-save ng ticks sa My Checklist para sa naka-login na user. Ina-update rin nito ang progress bar.
- **`hiring.js`:** Nagfi-filter ng job cards habang nagta-type sa search box.
- **`offices.js`:** Binubuo ang Google Maps link galing sa napiling opisina at lugar, at binubuksan ito sa bagong tab.
- **`free-docs.js`:** Tinitingnan kung naka-tick ang tatlong checkbox at nagpapakita ng resulta.

### Images
- **`images/logo.png`:** Logo ng Asikaso PH. Makikita sa header at bilang icon sa browser tab.

> Lahat ng code files ay may Taglish comments. Buksan lang ang kahit anong file at basahin ang mga linyang nagsisimula sa `<!--`, `/*` o `//`.

---

## 3. Paano Gumagana ang Website (Step-by-Step)

### Ang localStorage, sa madaling salita
Isipin ang browser na may maliit na **cabinet na may mga drawer**. Bawat drawer ay may pangalan at may laman na text. Hindi ito nabubura kahit isara ang browser.

Tatlong klase ng drawer ang ginagamit namin:

- **`asikaso_users`:** listahan ng lahat ng accounts (email at password).
- **`asikaso_current_user`:** email ng taong naka-login ngayon. Ito ang tinatawag na "session".
- **`asikaso_checklist_<email>`:** ticks ng checklist ng account na iyon. Halimbawa: `asikaso_checklist_juan@mail.com`.

Ang cabinet na ito ay nasa **browser ng bawat user**. Wala itong koneksyon sa internet at hindi ito nakikita ng ibang tao.

### A. Sign Up (gumawa ng account)
1. Pupunta ang user sa `signup.html` at ita-type ang email, password, at ulit na password.
2. Pipindutin niya ang **Sign up**. Hinuhuli ng `auth.js` ang pagpindot at pinipigilan ang pag-reload ng page.
3. Nililinis ang email. Tinatanggal ang espasyo at ginagawang maliit na letra lahat.
4. Sinusuri ng code ang tatlong bagay:
   - May **6 characters** ba ang password?
   - **Pareho** ba ang dalawang password?
   - May account na ba sa email na ito? (bawal ang doble)
5. Kung may mali, may pulang mensahe at titigil ang code.
6. Kung tama, idinadagdag ang bagong account sa `asikaso_users`.
7. Isinusulat ang email sa `asikaso_current_user`, kaya **naka-login na agad ang user**.
8. Dadalhin siya sa `checklist.html`.

### B. Login
1. Ita-type ng user ang email at password sa `login.html`.
2. Hahanapin ng `auth.js` ang email sa listahan sa `asikaso_users`.
3. Kung wala ang account **o** mali ang password, lalabas ang **"Wrong email or password."**
4. Kung tama, isinusulat ang email sa `asikaso_current_user` (ito ang pagiging naka-login).
5. Dadalhin siya sa `checklist.html`.

### C. Logout
1. Pipindutin ang **Logout** sa menu.
2. Buburahin lang ang `asikaso_current_user`. Nananatili ang account at ang checklist.
3. Babalik ang user sa Home page.

### D. Login o Logout sa menu
- Tumatakbo ang `auth.js` sa **bawat page**.
- Tinitingnan nito kung may laman ang `asikaso_current_user`.
- Kung **meron**, itinatago ang Login at ipinapakita ang Logout. Kung **wala**, kabaligtaran.

### E. Show / Hide Password
1. May checkbox na **Show password** sa Login at Sign up.
2. Ang password field ay `type="password"`, kaya tuldok ang nakikita.
3. Kapag na-tick ang checkbox, pinapalitan ng `auth.js` ang type at ginagawang `type="text"`, kaya makikita na ang letra.
4. Kapag in-untick, ibinabalik sa `type="password"`.
5. Sa Sign up, pareho ang password at ang "ulit na password" na nagbabago.

### F. My Checklist
1. Pagbukas ng `checklist.html`, tinitingnan ng `checklist.js` kung may naka-login.
2. **Kung wala**, ipinapakita ang mensaheng "Log in to use the checklist" at may link sa Login at Sign up.
3. **Kung meron**, ipinapakita ang checklist at ang email ng user.
4. Binubuo ang pangalan ng drawer gamit ang email, halimbawa `asikaso_checklist_juan@mail.com`. Kaya **may sariling checklist ang bawat account**.
5. Kinukuha ang naka-save na ticks at tina-tick ulit ang mga checkbox.
6. Tuwing may na-tick o na-untick, **awtomatikong nase-save** ang bagong listahan (walang Save button).
7. Binibilang ang naka-tick na **8 core requirement** at ina-update ang progress bar at ang text na "3 of 8 ready". Ang tatlong "If needed" ay nase-save pero hindi binibilang.

### G. Demo account
May built-in na account para madaling masubukan ng instructor at panelist.

- **Email:** `jofrancis@gwapo.ph`
- **Password:** `jogwapo`

Awtomatiko itong ginagawa ng `auth.js` kapag wala pa ito sa localStorage. May sarili itong checklist, hiwalay sa ibang account.

### H. Ang ibang pages
- **Hiring search:** habang nagta-type, sinusuri ng `hiring.js` ang text ng bawat job card. Kapag walang tugma, itinatago ang card. Kapag wala talagang tugma, lalabas ang "No hiring notices match."
- **Where to go:** binubuo ng `offices.js` ang address na gaya ng `google.com/maps/search/?query=SSS branch Las Piñas` at binubuksan sa bagong tab.
- **Free documents:** kapag **lahat ng tatlong** checkbox ay naka-tick, berdeng mensahe na qualified. Kapag may kulang, pulang mensahe.

---

## 4. Defense Q&A Cheat Sheet

Maikli at madaling tandaan ang mga sagot dito. Sabihin ito sa sarili ninyong salita.

### Q1. Bakit localStorage ang gamit ninyo imbes na MySQL o Firebase?
**Taglish:** Static website lang po ang Asikaso PH at open access ito. Ang MySQL ay kailangan ng server at ang Firebase ay kailangan ng online na setup. Gusto namin na simple, libre, at kaya naming ipaliwanag ang bawat linya ng code. Sapat ang localStorage para sa layunin ng project: ang pag-save ng account at checklist ng user.

**English:** Our site is static and open access. A database would need a server and extra setup. We chose localStorage because it is free, simple, and every line can be explained. It is enough to save accounts and checklist progress for this project.

### Q2. Paano nase-save ang progress ng user?
**Taglish:** Tuwing may tini-tick sa checklist, kinukuha ng `checklist.js` ang lahat ng naka-tick at isinusulat bilang listahan sa localStorage. Ang pangalan ng drawer ay may kasamang email, kaya hiwalay ang checklist ng bawat account. Pagbukas ulit ng page, binabasa ito at tina-tick ulit ang mga checkbox.

**English:** Every time a box is ticked, `checklist.js` saves the ticked items as a list in localStorage. The storage key includes the user's email, so each account has its own checklist. When the page opens again, the list is read back and the boxes are ticked.

### Q3. Bakit kailangan ng login kung open access naman ang website?
**Taglish:** Required po ng instructor ang authentication. Ginawa naming makabuluhan: bukas sa lahat ang gabay, at ang login ay para lang sa My Checklist, kung saan nase-save ang progress ng user.

**English:** Authentication was required by our instructor. We made it meaningful: the guide is open to everyone, and login is only used to save each user's personal checklist.

### Q4. Ligtas ba ang password sa system ninyo?
**Taglish:** Hindi po ito ganap na ligtas. Plain text ang pagkakasave ng password sa browser, at kita ito kapag binuksan ang developer tools. Classroom demo lang po ito. Sa totoong website, sa server nase-save ang account at **hashed** (ginulo na) ang password, at hindi ito nababasa.

**English:** It is not fully secure. Passwords are stored as plain text in the browser and can be seen in the developer tools. This is a classroom demo. A real website stores accounts on a server and saves passwords in hashed form.

### Q5. Pwede bang gamitin ang account sa ibang cellphone o computer?
**Taglish:** Hindi po. Nasa browser lang ng gumawa ng account ang data, kaya hindi ito nasi-sync sa ibang device o browser. Mabubura rin ito kapag nilinis ang browser data. Para magkaroon ng sync, kailangan ng database sa server, na pwedeng gawin sa susunod na bersyon.

**English:** No. The data lives only in the browser where the account was created, so it does not sync to other devices, and clearing browser data deletes it. Syncing would need a server database, which can be a future improvement.

### Q6. Paano gumagana ang Show/Hide password?
**Taglish:** May checkbox po. Kapag na-tick, pinapalitan ng JavaScript ang `type` ng input mula `password` papuntang `text`, kaya nakikita ang letra. Kapag in-untick, ibinabalik sa `password`.

**English:** It is a checkbox. When ticked, JavaScript changes the input's `type` from `password` to `text` so the characters are visible. When unticked, it changes it back.

### Q7. Paano ninyo sinigurong madaling gamitin ang website (accessibility at design)?
**Taglish:** Simple at pare-pareho ang layout sa lahat ng page dahil iisa ang CSS. Ang bawat input ay may label. May alt text ang logo. May dilaw na outline kapag gumagamit ng Tab key. Iba-iba ang kulay ng link (normal, napuntahan na, hover, active). Gumagana rin sa phone dahil sa media query.

**English:** One shared stylesheet keeps every page consistent. Every input has a label, the logo has alt text, there is a visible keyboard focus outline, links have distinct visited, hover and active colors, and the layout adapts to phones through a media query.

### Q8. (Bonus) Bakit sample lang ang mga hiring notice?
**Taglish:** Para hindi kami magpakita ng maling impormasyon tungkol sa totoong kompanya. Malinaw na nakalagay na "Sample only" ang mga ito. Ipinapakita nila kung paano gagana ang feature.

**English:** We did not want to show false information about real companies, so the notices are clearly marked "Sample only". They demonstrate how the feature works.

---

## 5. Mabilis na Paalala Bago ang Defense

- Alamin ang **demo account** (`jofrancis@gwapo.ph` / `jogwapo`) at kung paano gumawa ng bagong account.
- Sabihin nang diretso na **plain text** ang password at na **hindi nagsi-sync** ang data. Mas maganda na kayo ang unang magsabi kaysa itanong pa ng panelist.
- Pwedeng ipakita ang laman ng localStorage: pindutin ang **F12**, buksan ang **Application** (Chrome/Edge) o **Storage** (Firefox), tapos **Local Storage**.
- Kapag may binago sa `.css` o `.js`, palitan ang `?v=3` sa lahat ng page (`?v=4`, at iba pa) para hindi gumamit ang browser ng lumang kopya.
- I-click ang lahat ng external link bago ang defense para siguradong walang sirang link.
