# VAT-GO website

This six-page static website introduces VAT-GO’s planned VAT and financial management platform for Bahrain. The feature explorer and invoice walkthrough run in the browser. Visitors can submit the contact form through Formspree or email the team directly.

## Run locally

1. Open the `VAT-GO-Website` folder in VS Code.
2. Enable the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` in Explorer and select **Open with Live Server**.
4. Follow the local address opened by the extension. Saving an edited file refreshes the browser.

Any static HTTP server can also serve this folder as its document root. The site runs directly from the source files without a build step. Bootstrap 5.3.3 is loaded from jsDelivr, and IBM Plex Sans is loaded from Google Fonts. The menu includes a local fallback for a CDN outage.

## Files and technologies

```text
VAT-GO-Website/
  index.html             Complete Home page
  about.html             Story, mission, objectives, values and team
  solutions.html         Product experiences, concept previews and workflow
  features.html          Filterable catalog, sample workflow and AI concepts
  demo.html              Interactive invoice walkthrough and purchase wallet
  contact.html           Inquiry form, availability and contact channels
  assets/
    css/style.css        Shared tokens, layouts, components and breakpoints
    js/main.js           Shared header, footer and interactions
    icons/interface.svg  Local decorative interface icons
    images/              Official logo artwork, favicon and Apple touch icon
  README.md
```

Pages use semantic HTML5, CSS3, Bootstrap’s responsive navbar and grid, and vanilla JavaScript. The dashboard illustration uses HTML, CSS and inline SVG. Its chart shows illustrative shapes rather than financial measurements.

## Edit the site

- **Branding.** The header and footer share the `brand` link in `assets/js/main.js`. It pairs the transparent `assets/images/vat-go-logo.png` with the VAT-GO name. Adjust display sizing with `.wordmark img` in `assets/css/style.css`. Each page references the supplied favicon and Apple touch icon in its head.
- **Navigation.** Edit the `pages` array in `main.js` for header links and footer quick links. Each HTML document’s `data-page` value matches its filename stem and determines the active link.
- **Footer.** Edit the footer template in `main.js` for the description, solution links and contact details. Keep the official mailbox and team directory link in sync with the six HTML-only footers. JavaScript supplies the current year. Update the year in the static fallbacks annually.
- **Content.** Edit each page’s main element, title and meta description in its HTML file. Keep prototype and development status visible beside the capability it describes.

## Phase 1 delivery

Home includes the hero and dashboard concept, four value statements, the problem and approach, three planned solutions, six feature highlights, a four-step workflow, a demo introduction, a final call to action and the shared footer. All six pages use the sticky header, current-page indicator, mobile menu, skip link and keyboard focus styling. Reveal effects respect reduced-motion preferences.

## Phase 2 delivery

**About Us** includes the page introduction, story and product vision graphic, mission and vision, six objectives, four values, three team profiles and a closing invitation to explore Solutions.

**Solutions** includes the page introduction, audience overview, business workspace, consumer app, independent reporting concept, ecosystem workflow, product rationale and demo invitation. Each concept preview has a caption. Preserve the distinction between planned features, work in development and verified availability when revising copy.

### Maintaining the new pages

- Edit the linked team cards in `about.html#team` and `contact.html#team-contact`. Keep the member name and LinkedIn destination in the accessible label. About uses `.profile-card--portrait` with a portrait above each name. When changing a photo, supply a 336px square JPEG for the 112px frame. Keep the image dimensions, lazy loading and empty alt text because the card already identifies the person.
- Edit product descriptions and capability lists in `solutions.html`. Keep the section IDs `business`, `consumer` and `authority` aligned with the overview links.
- To use a verified product screenshot, replace the mock interface inside its `.product-study` figure with a responsive image using Bootstrap’s `img-fluid` class. Supply intrinsic dimensions and descriptive alt text, then update the caption to identify the actual screen and prototype status.
- Shared layouts use `.chapter-split`, `.chapter-pair` and `.chapter-trio`. The pages reuse the existing design tokens, buttons, feature cards, workflow steps and scroll-reveal behavior.

## Phase 3 delivery

- **Features** groups ten capabilities into financial management, VAT management, intelligent analysis and connected experiences. Visitors can filter the cards by category or restore all ten. The invoice example, AI preview and audience cards explain the intended workflows and development status.
- **Demo** links three experiences. The business walkthrough follows fictional invoice INV-014 through Dashboard, Invoice, VAT Review and Reporting. Direct step buttons and Previous/Next update the visible panel and announce the current step. The consumer wallet uses native disclosures for receipt and warranty details. The authority card opens the independent reporting concept on Solutions.
- **Contact** includes inquiry guidance, the four required fields, an optional inquiry type, a privacy note and an explicit delivery status. Native HTML validation handles missing fields and malformed email addresses.

Feature cards (`.catalog-card`), category controls (`.filter-controls`), walkthrough panels (`.walk-panel`) and contact fields (`.inquiry-fields`) use the shared stylesheet. Edit the cards and panels in their HTML pages. Keep category keys and walkthrough control targets aligned with their content. With JavaScript disabled, all feature cards and all four walkthrough panels are visible in reading order.

### Publish a verified prototype or product media

The owner plans to supply the Consumer App Figma resource. A design file can supply approved visuals. Interactive embedding requires a public prototype with a working start point. To publish an approved flow, open it in Figma presentation view, choose **Share prototype**, set the intended public view permissions, and copy the actual prototype link and official embed code. Test both in a signed-out browser. [Figma’s prototype embedding guide](https://help.figma.com/hc/en-us/articles/360039827134-Embed-files-and-prototypes)

Add the link and embed at the marked location in `demo.html#consumer-preview`. Give the iframe a descriptive title and `loading="lazy"`. Use a full-width wrapper with a mobile-friendly aspect ratio to reserve its space. Include an **Open Prototype** link outside the iframe with `target="_blank" rel="noopener noreferrer"`. Update the experience label after verifying that a visitor can complete the intended flow without a private account.

For approved screenshots, export the specific Consumer App frame to `assets/images/`. In `demo.html`, replace the decorative illustration inside `#view-consumer .product-study` with an `img` using the relative path, `class="img-fluid"`, intrinsic width and height, and alt text describing the screen. Keep the figure and update its caption. The equivalent Solutions figure is `#consumer .product-study`. Preserve the interactive receipt and warranty controls in `#consumer-preview`. For an approved recording, provide native video controls and captions for speech. The current product visuals use illustrative HTML, CSS and SVG.

### Contact form submission

The Contact page posts to the owner-provided Formspree endpoint `https://formspree.io/f/xnpdydqw`. To change the destination, replace the `action` on `#inquiry-form` in `contact.html` with the new form-specific HTTPS URL. Keep `method="post"`. Both submission paths use that same HTML setting. Keep the reply address field named `email` and the hidden `_gotcha` spam field.

With JavaScript, the form sends FormData with `Accept: application/json`. It locks the fields and submit button while waiting, announces progress and errors, and resets after Formspree accepts the inquiry. A failed or unconfirmed attempt retains the entries for retry. With JavaScript disabled, the browser validates the fields, posts them directly and displays the provider’s response. Visitors can also email `info@vatgo.app`.

**Local verification.** Chrome intercepted every provider-bound request before network access. Tests covered all four required fields, malformed email, blank optional inquiry type, the exact named payload, duplicate attempts, validation errors (422), rate limiting (429), server failure (500), an unexpected response, network loss, successful retry and native POST with JavaScript disabled. The normal, error and success layouts passed at 320, 375, 768, 1024 and 1440px. No application console errors or uncaught exceptions occurred.

**Owner verification.** From the intended website, send one inquiry with a recognizable subject. Check for the matching submission in Formspree and confirm the message arrived at `info@vatgo.app` with the visitor’s reply address. Automated tests sent no live messages. Actual mailbox delivery remains unverified.

### Phase 4 launch checklist

- [x] Six local pages, filterable catalog, guided business walkthrough, consumer record preview and reporting concept.
- [ ] Review the release diff and commit the approved changes, including `_config.yml`. The Jekyll configuration excludes the development log, this README and the unused white-background logo from the published site. The original artwork stays in the repository.
- [x] Confirm the public HTTPS site at `https://vatgo.app` and the project URL. Recheck the published pages after each approved release.
- [ ] Open each page directly under that path, reload it and check the logo, icons, navigation, Features filters and Demo steps. Check that the excluded log and white-background image return HTTP 404.
- [ ] Send one owner test and verify actual delivery to `info@vatgo.app` from the public contact page.
- [ ] Open the three team LinkedIn profiles signed out to confirm public access.
- [x] Verify the invoice walkthrough on the public HTTPS site. A future Consumer App prototype is optional for the demo requirement.
- [ ] Complete final signed-out, physical-device, cross-browser and assistive-technology checks before submission.

## Phase 2 verification

All six pages passed Chrome layout checks at 320, 375, 768, 1024 and 1440 CSS pixels. Checks covered page overflow, spacing between controls, team cards, product previews, the transparent logos and both site icons. All 42 distinct local URLs and fragments resolved. The four Solutions jump links cleared the sticky header at every tested width.

Home and Phase 2 CTA destinations, keyboard skip links, mobile menu opening, Escape focus return, reduced motion and JavaScript-disabled navigation passed. The shared script passed syntax checking and Chrome reported no console errors. Desktop and phone-width screenshots were reviewed. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Phase 3 verification

Chrome passed layout and overflow checks on all six pages at 320, 375, 768, 1024 and 1440 CSS pixels. All 44 local URLs and fragments resolved. All 12 navbar and footer quick links reached their destinations. The existing CTAs, mobile menu, Escape focus return, reduced motion, transparent branding, Bootstrap and font resources passed regression checks. Desktop and phone-width screenshots were inspected.

Keyboard checks covered category selection and reset (3/2/2/3 features by category), walkthrough step selection and boundaries, wallet disclosures, visible focus and skip links. With scripts disabled, navigation, all ten feature cards and all four walkthrough panels remained available. The shared JavaScript passed syntax checking and the browser reported no console errors.

Native validation caught empty required fields and malformed email. A valid sample triggered zero POST requests in the unconfigured state. With a temporary local destination in the browser and page JavaScript disabled, native submission produced a POST containing the expected named fields. The browser intercepted it before delivery. These Phase 3 tests predate the official mailbox and profile links. The Phase 3.6 matrix below gives their current verification status. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Phase 3.5 product experience

The Demo page’s existing experience selector now compares three product views, each with its audience, a labeled conceptual illustration and a working destination. Use Left/Right, Home or End on the tabs. Without JavaScript, the three panels are ordinary articles in reading order. Edit the panel and its corresponding tab together in `demo.html#product-showcase`.

The INV-014 walkthrough includes an accessible progress bar, direct step selection, Previous, Next and Restart. Restart returns focus to Dashboard. The two lamps at BHD 12.000 each give a BHD 24.000 subtotal. VAT classification remains open throughout the draft report.

Each of the ten feature cards has a native workflow disclosure and a related product link. Contact includes eight native FAQs and inline field errors associated with their inputs. The later Formspree activation is documented under Contact form submission. Social sharing titles and descriptions on all six pages use the existing page metadata. Keep these in sync when changing page copy.

### Local regression checks

All six pages passed Chrome checks at 320, 375, 768, 1024 and 1440 CSS pixels. All 46 local URLs and fragments tested resolved. Checks covered tab keyboard controls, restart focus and progress, feature filtering and disclosures, FAQs, form error recovery, blocked submission, Home CTAs, mobile navigation, Escape focus return, JavaScript-disabled navigation and reduced motion. Desktop and phone screenshots of the showcase were reviewed. No browser console errors were reported. Physical devices, assistive technology and external delivery still require verification before launch.

## Phase 3.6 release review · November 28, 2026

The official domain is `vatgo.app`. The public .app registration record lists Sav.com, LLC as registrar. The current review confirmed HTTPS access to all six pages. The owner verified receipt at `info@vatgo.app` through Resend. Website form delivery is a separate outstanding requirement.

All six footers link to the team directory with and without JavaScript. About and Contact list the owner-supplied profiles for [Mahmoud Albaqaali](https://www.linkedin.com/in/mahmood-albaqqali-158798416), [Jaafar Kashkool](https://www.linkedin.com/in/jaafar-kashkool-a0883b1ab) and [S. Sadiq Alkhorjani](https://www.linkedin.com/in/sayed-sadeq-alkhorjani-a13307360).

### Link and control inventory

These counts describe the Phase 3.6 site before form activation and include repeated links on different pages. Buttons include the mobile toggle on each page, the inactive contact button and the conditional submit button. Contact's six fields include its hidden spam trap. The last column counts anchors in the actual JavaScript-disabled DOM.

| Page | Anchors | Buttons | Disclosure controls | Form fields | Anchors with JS off |
|---|---:|---:|---:|---:|---:|
| Home | 31 | 1 | 0 | 0 | 22 |
| About | 26 | 1 | 0 | 0 | 17 |
| Solutions | 28 | 1 | 0 | 0 | 19 |
| Features | 34 | 6 | 10 | 0 | 25 |
| Demo | 27 | 11 | 2 | 0 | 18 |
| Contact | 30 | 3 | 8 | 6 | 21 |
| **Total** | **176** | **23** | **20** | **6** | **122** |

| Location | Destinations and actions verified |
|---|---|
| All pages | Skip → main. Both logos → Home. Header and footer page lists → the six named pages. Header CTA → Demo. Footer products → Solutions business, consumer and authority sections. Footer email → official mailbox. Team profiles → Contact directory. Mobile toggle opens the menu and Escape returns focus. With JS off, Menu jumps to the footer navigation. |
| Home | Hero → Solutions or Demo. About link and closing company CTA → About. Three product cards → corresponding Solutions sections. All features → Features. Product preview → Demo. Closing contact CTA → Contact. |
| About | Intro → team section. All three team members → respective LinkedIn URLs. Closing CTAs → Solutions and Contact. |
| Solutions | Intro → overview. Audience links → business, consumer and authority sections. Business CTA → feature explorer. Closing CTAs → Demo and Contact. |
| Features | Intro → explorer. The four category filters show 3, 2, 2 and 3 cards. All Features restores ten. Each card expands. In display order the detail links lead to invoice step 2, the sales dashboard, draft step 4, the business solution, VAT review step 3, AI analysis, the reporting solution, the purchase wallet, the reporting solution and the three-experience showcase. Closing CTAs → Demo and Solutions. |
| Demo | Intro → experience selector. Three tabs → corresponding preview. Panel links → walkthrough, wallet and reporting solution. Four direct steps, Previous, Next and Restart → selected step, progress and boundary state. Two native disclosures → receipt and warranty. Closing CTAs → Contact and Features. |
| Contact | Email links in the contact block, form guidance and FAQ → official mailbox. Three profiles → owner-supplied URLs. Eight FAQs expand, with local links to the wallet and walkthrough. Closing CTAs → Features and Demo. Four required fields validate. Inquiry type is optional. The unconfigured form made zero POST requests. |

Chrome tested the repository path `/website-VAT-GO/`. Edge tested the HTTP root used by a local static server. Both browsers activated every local anchor instance, including links inside disclosures and inactive tabs. All 50 distinct local URLs and fragments in the enabled-page resource and link check resolved. Email handlers were checked by URI. Actual application launch depends on the visitor's device. Profile destinations and new-tab attributes were checked separately from public access.

All six pages passed at 320, 375, 768, 1024 and 1440 CSS pixels in both browsers. Checks included overflow, header and footer alignment, keyboard controls, accessible names in the browser accessibility tree, skip links, mobile Escape focus return, reduced motion, no-script content and the CDN-outage menu. The transparent logo matched its tracked Git object. JavaScript and browser-console checks passed. Physical devices, Safari, Firefox and a live screen-reader session were not tested.

### Submission requirements

| ID | Requirement | Result | Evidence or remaining action |
|---|---|---|---|
| R01 | Professional custom domain | PASS | Registry record for `vatgo.app` lists Sav.com, LLC. |
| R02 | Public hosting | PASS | All six public HTTPS pages returned 200 with their expected titles. |
| R03 | Professional domain email | PASS | Owner confirmed receipt through Resend. Exact mailbox links verified in the site. |
| R04 | Complete Home | PASS | Introduction, solutions, capabilities, demo and contact routes reviewed. |
| R05 | Complete About | PASS | Story, mission, vision, objectives, values and team are present. |
| R06 | Mission, vision and objectives | PASS | Both statements and six objective cards on About. |
| R07 | Team members | PASS | Three names and roles on About and Contact. |
| R08 | Complete Solutions | PASS | Three audience-specific experiences with working section links. |
| R09 | Benefits and technical capabilities | PASS | Ten features with workflows, audiences and development status. |
| R10 | Audience and differentiation | PASS | Solutions and Features show how one transaction serves the owner, buyer and reviewer. |
| R11 | Accessible interactive Demo | PASS | Local keyboard-operated INV-014 walkthrough, progress, restart and readable no-script version. |
| R12 | Complete Contact page | PASS | Frontend includes official email, form, privacy guidance, team links and FAQs. Delivery is assessed in R13. |
| R13 | Working contact form | NOT VERIFIED | Endpoint configured and frontend tests passed. Owner verification of actual receipt is pending. |
| R14 | LinkedIn profile links | PASS | Three exact owner-supplied HTTPS URLs on both pages. Independent public access unverified. |
| R15 | Startup-style presentation | PASS | Existing FinTech design, official transparent logo and product status labels reviewed. |
| R16 | No academic diagrams | PASS | Six public pages and the asset inventory reviewed. Visuals illustrate product workflows. |
| R17 | Responsive website | PASS | Six pages at five widths in Chrome and Edge. |
| R18 | Working navigation and buttons | PASS | Local links and supported controls exercised. See Contact form submission for current test coverage and outstanding mailbox verification. |
| R19 | Public demo accessibility | PASS | Signed-out Chrome completed all four steps and restarted the public walkthrough. |
| R20 | Live submission URL | PASS | The public Home and Demo URLs worked over HTTPS. The current local refinements await release approval. |


### Current review · November 28, 2026

All six pages return HTTP 200 on `https://vatgo.app`. A signed-out Chrome session followed the public feature filters and INV-014 walkthrough, restarted the demo and selected the consumer experience. The six canonical and Open Graph URLs in the local source use the observed HTTPS addresses. Keep navigation and assets relative so a repository-path preview also works.

About uses three 336px JPEG crops rendered in 112px frames. Together they are 51,351 bytes, compared with 460,353 bytes for the full-resolution portraits. The page loads the crops lazily. The original photos stay in `assets/images/team/`. The Jekyll configuration excludes those three originals from the site. There are no application screenshots in the current asset inventory. Product figures remain labeled illustrations until approved, privacy-reviewed screens are supplied.

The Demo selection now updates the URL fragment in place, so reloading or sharing a selected step opens the same panel. Feature disclosures include their feature name in the accessible label. Contact retains the existing Formspree endpoint and native POST. A contradictory or malformed provider response keeps the visitor’s entries for retry.

Chrome at the repository path and Edge at the site root passed at 320, 375, 768, 1024 and 1440px. Checks covered 178 rendered links across six pages, 50 distinct local resource or fragment targets, 124 links with scripts disabled, keyboard controls, accessible names, menu focus return, team cards, reduced motion and console errors. Nine intercepted contact requests exercised both AJAX and native POST. Actual receipt at `info@vatgo.app` remains the owner's end-to-end check.

## Manual testing checklist

- Open all six pages over HTTP and confirm their titles, navigation, active link and footer.
- Follow the Home calls to action, introduction-page links and footer links. Check that preview and workflow links land on the intended content.
- At 320, 375, 768, 1024 and 1440 pixels, check wrapping, card spacing and horizontal scrolling.
- Use Tab to reach Skip to content. Open the mobile menu with the keyboard, follow a link, then reopen it and press Escape to check focus return.
- Scroll to check the sticky header. Enable reduced motion and confirm content stays visible.
- Check the browser console and network panel for missing files. Block the CDNs and repeat the mobile menu check.
- Review preview labels, development status and contact destinations whenever product copy changes.
