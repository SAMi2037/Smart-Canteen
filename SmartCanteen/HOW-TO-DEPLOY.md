# How to put SmartCanteen live on Vercel

This folder is ready to upload. You don't need to change any settings or add any keys.

## Before you start

- A free account at [vercel.com](https://vercel.com).
- This folder **without** `node_modules` or `dist`. The `SmartCanteen.zip` file that came with it is already clean.
- Vercel's free **Hobby** plan is for personal, non-commercial use only. If a real cafeteria or paying customer will use the site, choose the **Pro** plan. See [Vercel's terms](https://vercel.com/terms).

## Option A: drag and drop (easiest, no Git)

**First time**

1. Sign in to Vercel.
2. Open [vercel.com/drop](https://vercel.com/drop).
3. Drag `SmartCanteen.zip` (or this folder) onto the page.
4. Pick your team, type a project name such as `smartcanteen`, and press **Deploy**.
5. Wait for the build to finish. Vercel then shows your live link.

**Updating it later**

Open your project in the Vercel dashboard and drop the updated folder **onto that project**. Dropping on `vercel.com/drop` again would create a second, separate project.

## Option B: GitHub (updates itself after each push)

Use a **new, empty** repository for this folder. Don't push the old mixed folder: its Git history contains the classroom database.

1. On GitHub, create a new repository, for example `smartcanteen`. Don't add a README to it.
2. Open a terminal in this folder and run (replace `YOUR-USERNAME`):

```bash
git init
git add .
git commit -m "SmartCanteen"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smartcanteen.git
git push -u origin main
```

3. In Vercel, choose **Add New → Project**, import that repository, and press **Deploy**.

After that, this publishes a change:

```bash
git add .
git commit -m "Describe the change"
git push
```

## Option C: command line

Needs [Node.js](https://nodejs.org) 22 or newer. In this folder:

```bash
npm install -g vercel
vercel login
vercel --prod
```

## If you already have a SmartCanteen project on Vercel

The app used to sit inside a `frontend` folder. It is now at the top level.

- In the project's settings, find **Root Directory**. If it says `frontend`, clear it and save.
- To keep the same live link, update that project instead of creating a new one: drop the folder onto it (Option A), connect the new repository to it in its Git settings (Option B), or choose it when `vercel` asks which project to link (Option C).

## Settings, if Vercel asks

| Setting          | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Root Directory   | leave empty     |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |

`vercel.json` already sets the framework, build command and output directory.

## Check the live site

- [ ] The page opens on a phone and on a computer, and the food photos load.
- [ ] The menu button works on a phone or tablet.
- [ ] "Try QR Scan Demo" changes the table number shown above the menu.
- [ ] Add an item, open the tray, send the order, and step through the tracker.
- [ ] The dark/light switch works.
- [ ] The pilot request form opens your email app. Press **Send** there.

## What the site does not do yet

It is a **working demo**, not a live ordering system. There is no server or database, so:

- Orders stay in the customer's browser. **No kitchen or staff member receives them.** Don't put it on real tables yet.
- The kitchen dashboard, stock levels and sales figures are sample numbers.
- The QR codes are pictures. They can't be printed and scanned.
- The pilot request form sends nothing by itself. It opens the visitor's email app.

## Please check these before showing it to the public

These are your content, so they were left as they are:

- The LinkedIn, Twitter, Facebook and Instagram icons in the footer go to those sites' front pages. Add your own links or remove the icons (`src/components/Footer.jsx`).
- The footer shows `hello@smartcanteen.tech`. Remove it unless you own that address.
- The footer's "Security" notice mentions encrypted table tokens and payment safety. The site has neither (`src/components/Footer.jsx`).
- Figures such as "38%" and "1 in 5", "30-day free pilot" and "24/7 hotline" should be true or removed.

## Changing the menu

Dishes and prices are in `src/data/mockData.js`, and tables are in the `TABLES` list there. The phone picture at the top of the page has its own prices in `src/components/Hero.jsx`.

To try a change on your computer, run `npm install` once, then `npm run dev`.
