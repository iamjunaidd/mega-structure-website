# Mega Structure and Engineering Works: Website

The official website for an industrial and commercial metal fabrication business in Kashipur,
Uttarakhand. It is built with plain **HTML5, CSS3 and JavaScript**: no frameworks and no build step.

## Folder structure

```
mega-structure-website/
├── index.html              ← all page sections (Home, About, Services, Projects, Why Us, Process, Contact)
├── 404.html                ← "page not found" page
├── robots.txt              ← search-engine rules (update domain)
├── sitemap.xml             ← sitemap for Google (update domain)
├── css/
│   └── style.css           ← all styling (colours and fonts are at the top as variables)
├── js/
│   ├── config.js           ← ★ BUSINESS DETAILS: edit this file ★
│   └── main.js             ← site behaviour (menu, gallery, form, WhatsApp, map, SEO data)
└── assets/
    ├── favicon.svg
    └── images/
        ├── README.md       ← list of image file names to add
        ├── services/       ← service card photos
        └── projects/       ← portfolio photos
```

## 1. Before going live: checklist

Open **`js/config.js`** and update:

- [ ] `phoneDisplay`, `phone`: your real phone number
- [ ] `whatsapp`: your WhatsApp number (e.g. `919876543210`)
- [ ] `email` and `hours` (optional; they stay hidden while empty)
- [ ] `social`: your Facebook/Instagram/etc. URLs (set any to `""` to hide its icon)
- [ ] `website`: your final domain
- [ ] `mapEmbedUrl` / `mapsProfileUrl` (optional, for an exact map pin)

Then:

- [ ] Replace `your-domain.com` in `index.html` (canonical and og tags), `robots.txt` and `sitemap.xml`
- [ ] Add real photos (see `assets/images/README.md`)
- [ ] Add real projects in `config.js` → `projects`

## 2. Running locally

**Easiest:** double-click `index.html` to open it in your browser.

**Recommended (behaves like a real server):** open a terminal in this folder and run one of:

```bash
# Python (installed on most computers)
python -m http.server 8080

# or Node.js
npx serve .
```

Then visit <http://localhost:8080>. In VS Code, the **Live Server** extension also works.

## 3. How the enquiry form works

- **Default:** when a visitor submits the form, WhatsApp opens with the enquiry already typed
  (name, phone, service, location, description). The visitor presses *Send* and it reaches your WhatsApp.
  This needs no server and costs nothing.
- **Optional, receive enquiries by email:** create a free form at [Formspree](https://formspree.io),
  copy the endpoint (e.g. `https://formspree.io/f/abcdwxyz`) and paste it into `formEndpoint` in
  `config.js`. The form will then submit in the background and show a "thank you" message.

The form validates name, a 10-digit Indian mobile number, service and description, and includes a
hidden spam trap.

## 4. Publishing online (free options)

### Option A: Netlify (simplest)
1. Create a free account at <https://app.netlify.com>.
2. Go to **Add new site → Deploy manually** and drag the whole `mega-structure-website` folder in.
3. The site is live in seconds at a `*.netlify.app` address.

### Option B: Cloudflare Pages
1. Create a free account at <https://dash.cloudflare.com> → **Workers & Pages → Create → Pages → Upload assets**.
2. Upload the folder. It goes live at `*.pages.dev`.

### Option C: GitHub Pages
1. Create a GitHub repository and upload all files (with `index.html` at the top level).
2. Go to **Settings → Pages → Deploy from branch → main / root**.

### Option D: Shared hosting (Hostinger, GoDaddy, BigRock, etc.)
Upload all files into the `public_html` folder using the hosting **File Manager** or FTP.

## 5. Connecting a custom domain

1. **Buy a domain** (e.g. `megastructurekashipur.com` or `.in`) from GoDaddy, Hostinger,
   BigRock, Namecheap or Cloudflare.
2. In your host's dashboard, open **Domain settings → Add custom domain** and enter your domain.
3. At your domain registrar, open **DNS settings** and add the records your host shows you. Typically:

   | Host | Type | Name | Value |
   |---|---|---|---|
   | Netlify | `A` | `@` | `75.2.60.5` |
   | Netlify | `CNAME` | `www` | `your-site.netlify.app` |
   | GitHub Pages | `A` | `@` | `185.199.108.153` (+ .109, .110, .111) |
   | GitHub Pages | `CNAME` | `www` | `yourusername.github.io` |
   | Cloudflare Pages | `CNAME` | `www` | `your-project.pages.dev` (set up automatically if the domain is on Cloudflare) |

   *Always use the exact values your host's dashboard shows, because they can change.*
4. Wait for DNS to update (usually minutes, sometimes up to 24–48 hours).
5. Turn on **HTTPS/SSL**. Netlify, Cloudflare and GitHub Pages do this for free, often automatically.
6. Update `your-domain.com` in the files listed in the checklist above.

## 6. Getting found on Google (local SEO)

The site already includes SEO-focused titles and descriptions, keyword-rich headings, `LocalBusiness`
structured data (generated from `config.js`), local geo tags, a sitemap and `robots.txt`. After launch:

1. **Create or claim your Google Business Profile** at <https://business.google.com>. Use exactly the
   same business name, address and phone number as on the website. This matters most for
   "near me" and "in Kashipur" searches.
2. **Add the site to Google Search Console** (<https://search.google.com/search-console>), verify it
   and submit `https://your-domain.com/sitemap.xml`.
3. Add the website link to your Google Business Profile, WhatsApp Business profile and social pages.
4. Upload **real project photos** with descriptive file names (e.g. `industrial-shed-kashipur.jpg`).
5. Ask satisfied customers to leave Google reviews.

## 7. Customising the design

- **Colours and fonts:** the variables at the top of `css/style.css` (`--c-accent` is the industrial orange).
- **Text:** edit `index.html` directly. Each section is labelled with a comment.
- **Services:** service cards are in `index.html`. If you rename a service, update the matching
  `data-enquire` value and the name in `config.js` → `services`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari on desktop, Android and iOS.
Animations are reduced automatically for visitors who turn on "reduce motion".
