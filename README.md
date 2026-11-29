# Axis Engineering — Website

Marketing website for **Axis Engineering** — design and manufacture of linear
induction motors (LIMs) and permanent-magnet (magnetic) braking solutions.

A static multi-page site: a short homepage, product/application pages and a
dedicated `contact/` page. Homepage/contact styles and behaviour live in
`assets/home.css` and `assets/home.js`; inner pages use the shared brand styles
in `assets/home.css` plus `assets/site-pages.css` and `assets/site-pages.js`.
The primary header dropdowns and mobile menu share `assets/navigation.js`.
No build step and no dependencies.

Cloudflare Web Analytics is installed once before the closing body tag on all
15 HTML pages. Its public beacon token identifies this site; it is not an API
credential. Keep the snippet on new pages and avoid duplicate installation.
Reporting is under Cloudflare > Observability > Analytics > Web analytics for
www.axisengineering.co.uk. Visits are not unique people; initial figures include
our verification visits. Reports begin at installation and have no historic
traffic. The privacy notice discloses the service. Hosting remains GitHub Pages.

Space Grotesk and Inter are self-hosted under `assets/fonts/`, with their open
font licences. Every page shares `assets/fonts.css` and preloads the two common
Latin WOFF2 files. Keep those preload paths and the font-face URLs identical to
avoid duplicate downloads. Do not reintroduce external Google Fonts requests.

**Hosting:** GitHub Pages — served from the `main` branch (root) at
<https://www.axisengineering.co.uk/>. Pushing to `main` triggers deployment.
Verify the deployment and the custom domain before describing a change as live.

Keep the homepage a signpost, not a technical brochure. Detailed engineering
explanations belong on the existing product, application and resources pages.
Existing homepage fragment links remain supported.

Keep inner pages concise: a short overview, four focused sections, comparison
tables/checklists and links to related technical detail. Important operating
limits stay visible. The six original vector illustrations are shown inline
and animate automatically, with no dropdowns or playback buttons. Reduced-motion
and print views remain static. Mobile tables show their column labels; diagrams can pan inside their
own panels. Privacy-policy wording is not part of routine copy shortening.

The enquiry form uses the existing Web3Forms endpoint. Test success/failure with
a mocked request; do not send test enquiries to the real sales inbox. A client
timeout is an uncertain delivery state, not proof that the enquiry was rejected.

Local audit scripts, screenshots and predecessor snapshots are under the ignored
`audit-artifacts/` directory and must not be deployed. Preview with a local HTTP
server, not a file URL, because asset and page links are root-relative.
