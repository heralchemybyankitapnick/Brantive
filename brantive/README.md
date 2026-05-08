# Brantive Website

Built with **React + Vite**. Matches the Figma design with cream/beige background, deep purple & crimson editorial typography.

---

## 📁 Project Structure

```
brantive/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx          ← Entry point
│   ├── App.jsx           ← Assembles all sections
│   ├── index.css         ← Global styles & CSS variables
│   ├── content.js        ← ✏️  EDIT ALL TEXT & CONTENT HERE
│   ├── assets/
│   │   └── logo.jpeg     ← Replace with your logo
│   ├── hooks/
│   │   └── useFadeUp.js  ← Scroll animation hook
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Services.jsx
│       ├── Work.jsx
│       ├── Contact.jsx
│       └── Footer.jsx
```

---

## ✏️ How to Make Changes

### Change text / numbers / links
Open `src/content.js` — every piece of text on the site lives here.

### Change the logo
Replace `src/assets/logo.jpeg` with your new logo file,
then update the import in `Navbar.jsx` and `Footer.jsx` if the filename changes.

### Add a work image
In `content.js`, set `image: "/your-image.jpg"` on any work item
and place the file in the `public/` folder.

### Change colors
Open `src/index.css` and edit the `:root` variables:
```css
--bg:      #f2ece4;   /* background */
--purple:  #2b1f4e;   /* main dark color */
--crimson: #8b1a1a;   /* accent red */
```

### Add a new section
1. Create `src/components/NewSection.jsx`
2. Add your content to `src/content.js`
3. Import and add `<NewSection />` in `src/App.jsx`

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Opens at http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
# → Creates a `dist/` folder with all static files
```

---

## 🌐 Deploy to GitHub Pages + GoDaddy Domain

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial Brantive website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/brantive.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages
1. Go to your repo → **Settings → Pages**
2. Source: **GitHub Actions**
3. Create `.github/workflows/deploy.yml` (see below)

### Step 3 — GitHub Actions Deploy File
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Step 4 — Connect GoDaddy Domain
Add these DNS records in GoDaddy:

| Type  | Name | Value                    |
|-------|------|--------------------------|
| A     | @    | 185.199.108.153          |
| A     | @    | 185.199.109.153          |
| A     | @    | 185.199.110.153          |
| A     | @    | 185.199.111.153          |
| CNAME | www  | YOUR_USERNAME.github.io  |

Then in GitHub Pages settings, add your custom domain (e.g. `www.brantive.com`).

> ⏱️ DNS takes 10 min – 48 hrs to propagate.
