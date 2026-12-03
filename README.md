# TechFami App Demo

A clickable iPhone preview to show clients how their app will work, before it's built.
TechFami branding is on the left, the phone is in the centre.

## Folder structure

```
index.html              ← open this in a browser (same for every client)
core/
  frame.css             ← phone frame, TechFami branding, ready-made app styles
  frame.js              ← the engine: navigation, taps, tab bar
clients/
  clients.js            ← list of client folders
  _template/app.js      ← blank starter: COPY THIS for a new client
  shopease/app.js       ← full example: shop with a working cart
```

`core/` and `index.html` stay the same for every client. Each client only has **one file**: `clients/<name>/app.js`.

## New client demo in 3 steps

1. Copy the folder `clients/_template` and rename it, e.g. `clients/foodhub`.
2. Add one line to `clients/clients.js`:
   ```js
   { id: "foodhub", label: "FoodHub (food delivery)" },
   ```
3. Open `index.html?client=foodhub`.

Then edit `clients/foodhub/app.js`:
- client name, app name, tagline and colours
- the bottom tab bar
- the screens (each is a block of HTML)

## Making buttons work (no code needed)

Add these attributes to any element in a screen's HTML:

| Attribute | What it does |
|---|---|
| `data-go="home"` | go to the screen with id `home` |
| `data-back` | go back |
| `data-toast="Saved!"` | show a pop-up message at the top |
| `data-toggle` | on/off switch |
| `data-select="size"` | pick one in a group |
| `data-action="addCart"` | run your own code from `actions` in app.js |

Placeholders `{{name}}`, `{{tagline}}`, `{{initial}}` and `{{client}}` are filled from the top of app.js.
Icons: `[[icon:home]]`, plus cart, bell, user, search, heart, back, calendar, chat, grid, map, settings and check.

## TechFami logo

Put the logo at `core/logo.png`. Then in `index.html`, replace `<div class="logo-mark">T</div>` with:
`<div class="logo-mark"><img src="core/logo.png" alt="TechFami"></div>`

## Get the project on a new computer

```bash
git clone <your-repo-url> "apps demo interface"
cd "apps demo interface"
python3 -m http.server 5173
```
Then open http://localhost:5173/?client=shopease

## Add a client and save it to GitHub

```bash
git checkout -b client/foodhub
cp -R clients/_template clients/foodhub
# edit clients/foodhub/app.js and add the line in clients/clients.js
git add . && git commit -m "Add FoodHub client demo"
git push -u origin client/foodhub
```

## Nova Aesthetic Clinic demo (clients/nova), opens by default

Same screens and design as CareClinic (below), filled with information from https://www.novaaestheticclinics.com/:
logo (`clients/nova/logo.png`), clinic name, Kurla area, phone numbers, their doctors and **57 services** in their website's
categories (Skin care, Hair, Facials, Laser, Weight, Specialist, Surgery, Dental, Physio, Homeopathy).
- **Patient:** the speciality pills filter services and doctors on Home; "See all" opens **Our services** (search across all
  categories) → service detail (duration, price, doctor, related program) → **Book appointment** with that service filled in.
- **Admin:** Dashboard → **Services** (also in Settings): live services and bookings count, filter by category, search,
  edit price / time / doctor / description, hide or show to patients, **+** to add a new service.
Prices, the three doctors marked "(sample)" and the patients are demo data: edit `SERVICES` and `DOCTORS` at the top of
`clients/nova/app.js`. Open the old demo with `index.html?client=clinic`.

## CareClinic demo (clients/clinic)

Clinic appointment app with two roles that share the same data:
- **Patient:** find a doctor by speciality, book a date + time + visit type, reschedule / cancel, medical profile.
- **Clinic admin:** manages the whole clinic: dashboard (today, pending, doctors, patients, revenue),
  doctors (add a doctor, mark on leave / available), patients (search, add, book for them),
  all bookings (filter by status and by doctor, accept / decline / mark completed), clinic settings.

Demo story for the client: book as the patient → switch to Clinic Admin → see it in Bookings and accept →
put a doctor on leave and show they disappear from the patient app → add a new doctor and show they appear.
Open: `index.html?client=clinic` (it is also the default).

**Treatment courses** (multi-month programs such as a 6-month Skin Care program with 2 visits a month for ₹30,000):
- **Patient (Treatments tab):** see course progress (sessions done, current month, amount due), book the next session,
  pay this month's installment or the full balance (demo only), and request to join a program.
- **Admin (Courses tab):** approve join requests, enroll a patient with a custom fee and a monthly or full payment plan,
  record payments (Cash / UPI / Card), track sessions (+ / −), and mark a course completed. Admins can also create new
  programs with a duration, visits per month and price. Completing a course-session booking counts it automatically.
Edit the `COURSES` and `ENROLLMENTS` arrays at the top of `clients/clinic/app.js` to change the sample data.

**Patient login + notifications:** patients sign in with a username and password (demo: first name / firstname@123,
e.g. `rohan` / `rohan@123`; the login screen lists all demo accounts). When the admin adds a patient, a username and
password are created and shown on that patient's page (App login box: show / hide, reset password, send to patient).
When the admin schedules, confirms or declines a visit, starts a course or records a payment, a notification goes
only to that patient (`notify(api, pid, …)`). The patient sees it on the bell badge and in Notifications after logging in.
Demo story: admin books Rohan → log out → log in as Anjali (nothing new) → log in as Rohan (1 new notification).

**Medical records + prescriptions:** the patient opens them from Profile (reports with results, visit notes, prescriptions
with medicines, timing 1-0-1 and advice). The admin sees them on each patient's page and can **＋ Write** a prescription
or **＋ Add report** (results, Normal / Needs review, attached file); the patient is notified. A completed appointment
also has a "Write prescription" button. Sample data: `PRESCRIPTIONS` and `RECORDS` at the top of `clients/clinic/app.js`.

Multiple tab bars: `tabs: { patient: [...], admin: [...] }`, and `tab: "a-patients"` on a screen to mark which tab it belongs to.
# docter_app_demo
