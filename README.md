# VAT-GO website

This six-page static website introduces VAT-GO’s planned VAT and financial management platform for Bahrain. Visitors can filter features, compare three product experiences and inspect four authentic Consumer App screenshots. Visitors can submit the contact form through Formspree or email the team directly.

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
  demo.html              Product tabs, Consumer App gallery and prototype status
  contact.html           Inquiry form, availability and contact channels
  assets/
    css/style.css        Shared tokens, layouts, components and breakpoints
    js/main.js           Shared header, footer and interactions
    icons/interface.svg  Local decorative interface icons
    images/              Branding, portraits and app-public/ display images
  README.md
```

Pages use semantic HTML5, CSS3, Bootstrap’s responsive navbar and grid, and vanilla JavaScript. Page content and gallery links work without JavaScript. The shared script progressively enhances navigation, tabs, category filtering and contact submission.

## Edit the site

- **Branding.** The header and footer share the `brand` link in `assets/js/main.js`. It pairs the transparent `assets/images/vat-go-logo.png` with the VAT-GO name. Adjust display sizing with `.wordmark img` in `assets/css/style.css`. Each page references the supplied favicon and Apple touch icon in its head.
- **Navigation.** Edit the `pages` array in `main.js` for header links and footer quick links. Each HTML document’s `data-page` value matches its filename stem and determines the active link.
- **Footer.** Edit the footer template in `main.js` for the description, solution links and contact details. Keep the official mailbox and team directory link in sync with the six HTML-only footers. JavaScript supplies the current year. Update the year in the static fallbacks annually.
- **Content.** Edit each page’s main element, title and meta description in its HTML file. Keep prototype and development status visible beside the capability it describes.

## Phase 1 delivery

Home includes the single-column hero, four value statements, the problem and approach, three planned solutions, six feature highlights, a four-step workflow, a demo introduction, a final call to action and the shared footer. All six pages use the sticky header, current-page indicator, mobile menu, skip link and keyboard focus styling. Reveal effects respect reduced-motion preferences.

## Phase 2 delivery

**About Us** includes the page introduction, story and product vision graphic, mission and vision, six objectives, four values, three team profiles and a closing invitation to explore Solutions.

**Solutions** includes the page introduction, audience overview, business workspace, consumer app, independent reporting concept, ecosystem workflow, product rationale and demo invitation. Each concept preview has a caption. Preserve the distinction between planned features, work in development and verified availability when revising copy.

### Maintaining the new pages

- Edit the linked team cards in `about.html#team` and `contact.html#team-contact`. Keep the member name and LinkedIn destination in the accessible label. About uses `.profile-card--portrait` with a portrait above each name. When changing a photo, supply a 336px square JPEG for the responsive circular frame (up to 112px). Keep the image dimensions, lazy loading and empty alt text because the card already identifies the person.
- Edit product descriptions and capability lists in `solutions.html`. Keep the section IDs `business`, `consumer` and `authority` aligned with the overview links.
- Use the same public Digital Warranties image on Solutions and in the Demo gallery. Keep each source image’s intrinsic dimensions in the markup.
- Shared layouts use `.chapter-split`, `.chapter-pair` and `.chapter-trio`. The pages reuse the existing design tokens, buttons, feature cards, workflow steps and scroll-reveal behavior.

## Phase 3 delivery

- **Features** groups ten capabilities into financial management, VAT management, intelligent analysis and connected experiences. Visitors can filter the cards by category or restore all ten. The invoice example, AI preview and audience cards explain the intended workflows and development status.
- **Demo** includes the Business, Consumer and VAT-GO NBR Portal tabs, four full-size gallery links and prototype availability. VAT-GO develops its reporting interface independently.
- **Contact** includes inquiry guidance, the four required fields, an optional inquiry type, a privacy note and an explicit delivery status. Native HTML validation handles missing fields and malformed email addresses.

The feature filters reveal matching cards. With JavaScript disabled, all ten cards and all three Demo product descriptions remain readable. The fictional invoice walkthrough and purchase wallet have been retired.

### Consumer screenshots and Figma prototype

The gallery at `demo.html#app-screens` displays the dashboard, digital warranties, invoices and settings. Each captioned image opens its full-resolution JPEG in the same tab. Browser Back returns to the gallery. Solutions uses the warranties screen beside its product description. The owner confirmed the example transaction records are fictional and cleared for public display.

Public copies in `assets/images/app-public/` preserve the complete screen and mask personal account names. The raw captures in `assets/images/app/` include account names and a separate customer QR/reference image. Jekyll excludes that entire directory. Check that it is absent from any release artifact. These originals are already tracked in Git. A Pages exclusion does not remove them from repository downloads or history. The owner should review their prior exposure and whether the customer reference needs replacement.

**Public Figma prototype pending.** The university’s public interactive demonstration requirement remains open. When the owner provides the prototype:

1. Open the Figma presentation link signed out and complete its intended flow on desktop and mobile.
2. In `demo.html#prototype`, replace the HTML comment with an **Open Interactive Prototype** anchor using the verified URL, `class="btn btn-mint"`, `target="_blank"` and `rel="noopener noreferrer"`. Update the availability copy in Demo and Contact.
3. For an optional embed, copy the official embed URL from Figma’s sharing dialog. Give the iframe a descriptive title, lazy loading and a responsive wrapper with a reserved aspect ratio. Keep the external link available beside it.
4. Verify keyboard access and signed-out access from the published site before marking the demonstration complete.

### Contact form submission

The Contact page posts to the owner-provided Formspree endpoint `https://formspree.io/f/xnpdydqw`. To change the destination, replace the `action` on `#inquiry-form` in `contact.html` with the new form-specific HTTPS URL. Keep `method="post"`. Both submission paths use that same HTML setting. Keep the reply address field named `email` and the hidden `_gotcha` spam field.

With JavaScript, the form sends FormData with `Accept: application/json`. It locks the fields and submit button while waiting, announces progress and errors, and resets after Formspree accepts the inquiry. A failed or unconfirmed attempt retains the entries for retry. With JavaScript disabled, the browser validates the fields, posts them directly and displays the provider’s response. Visitors can also email `info@vatgo.app`.

**Local verification.** Chrome intercepted every provider-bound request before network access. Tests covered all four required fields, malformed email, blank optional inquiry type, the exact named payload, duplicate attempts, validation errors (422), rate limiting (429), server failure (500), an unexpected response, network loss, successful retry and native POST with JavaScript disabled. The normal, error and success layouts passed at 320, 375, 768, 1024 and 1440px. No application console errors or uncaught exceptions occurred.

**Owner verification.** From the intended website, send one inquiry with a recognizable subject. Check for the matching submission in Formspree and confirm the message arrived at `info@vatgo.app` with the visitor’s reply address. Automated tests sent no live messages. Actual mailbox delivery remains unverified.

### Phase 4 launch checklist

- [x] Six local pages, filterable catalog, three product tabs, Consumer App screens and independent reporting preview.
- [ ] Review the release diff and commit the approved changes, including `_config.yml`. The Jekyll configuration excludes the development log, this README and the unused white-background logo from the published site. The original artwork stays in the repository.
- [x] Confirm the public HTTPS site at `https://vatgo.app` and the project URL. Recheck the published pages after each approved release.
- [ ] Open each page directly under that path, reload it and check the logo, icons, navigation, Features filters, Demo tabs and full-size screen links. Check that the excluded log and white-background image return HTTP 404.
- [ ] Send one owner test and verify actual delivery to `info@vatgo.app` from the public contact page.
- [ ] Open the three team LinkedIn profiles signed out to confirm public access.
- [ ] Configure the public Figma prototype and verify signed-out access to the intended flow.
- [ ] Complete final signed-out, physical-device, cross-browser and assistive-technology checks before submission.

## Phase 2 verification

All six pages passed Chrome layout checks at 320, 375, 768, 1024 and 1440 CSS pixels. Checks covered page overflow, spacing between controls, team cards, product previews, the transparent logos and both site icons. All 42 distinct local URLs and fragments resolved. The four Solutions jump links cleared the sticky header at every tested width.

Home and Phase 2 CTA destinations, keyboard skip links, mobile menu opening, Escape focus return, reduced motion and JavaScript-disabled navigation passed. The shared script passed syntax checking and Chrome reported no console errors. Desktop and phone-width screenshots were reviewed. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Phase 3 verification

Chrome passed layout and overflow checks on all six pages at 320, 375, 768, 1024 and 1440 CSS pixels. All 44 local URLs and fragments resolved. All 12 navbar and footer quick links reached their destinations. The existing CTAs, mobile menu, Escape focus return, reduced motion, transparent branding, Bootstrap and font resources passed regression checks. Desktop and phone-width screenshots were inspected.

Keyboard checks covered category selection and reset (3/2/2/3 features by category), visible focus and skip links. With scripts disabled, navigation, all ten feature cards remained available. The shared JavaScript passed syntax checking and the browser reported no console errors.

Native validation caught empty required fields and malformed email. A valid sample triggered zero POST requests in the unconfigured state. With a temporary local destination in the browser and page JavaScript disabled, native submission produced a POST containing the expected named fields. The browser intercepted it before delivery. These Phase 3 tests predate the official mailbox and profile links. The Phase 3.6 matrix below gives their current verification status. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Phase 3.5 product experience

The Demo page’s existing experience selector now compares three product views, each with its audience and a working destination. Use Left/Right, Home or End on the tabs. Without JavaScript, the three panels are ordinary articles in reading order. Edit the panel and its corresponding tab together in `demo.html#product-showcase`.

Each of the ten feature cards has a native workflow disclosure with related product links where applicable. Contact includes eight native FAQs and inline field errors associated with their inputs. The later Formspree activation is documented under Contact form submission. Social sharing titles and descriptions on all six pages use the existing page metadata. Keep these in sync when changing page copy.

### Local regression checks

All six pages passed Chrome checks at 320, 375, 768, 1024 and 1440 CSS pixels. All 46 local URLs and fragments tested resolved. Checks covered tab keyboard controls, feature filtering and disclosures, FAQs, form error recovery, blocked submission, Home CTAs, mobile navigation, Escape focus return, JavaScript-disabled navigation and reduced motion. Desktop and phone screenshots of the showcase were reviewed. No browser console errors were reported. Physical devices, assistive technology and external delivery still require verification before launch.

## Phase 3.6 release review · November 28, 2026

The official domain is `vatgo.app`. The public .app registration record lists Sav.com, LLC as registrar. The current review confirmed HTTPS access to all six pages. The owner verified receipt at `info@vatgo.app` through Resend. Website form delivery is a separate outstanding requirement.

All six footers link to the team directory with and without JavaScript. About and Contact list the owner-supplied profiles for [Mahmoud Albaqaali](https://www.linkedin.com/in/mahmood-albaqqali-158798416), [Jaafar Kashkool](https://www.linkedin.com/in/jaafar-kashkool-a0883b1ab) and [S. Sadiq Alkhorjani](https://www.linkedin.com/in/sayed-sadeq-alkhorjani-a13307360).

### Navigation

Home links to the product pages. The shared footer includes the official mailbox and the Contact team directory. Features and the Contact FAQ link directly to the Consumer App gallery. The Solutions gallery link opens the same four screens. The Contact prototype link resolves to the availability section. The mobile menu supports Escape and returns keyboard focus to its toggle.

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
| R11 | Accessible interactive Demo | INCOMPLETE | Product tabs and screenshots are available locally. A public, usable Figma flow is pending. |
| R12 | Complete Contact page | PASS | Frontend includes official email, form, privacy guidance, team links and FAQs. Delivery is assessed in R13. |
| R13 | Working contact form | NOT VERIFIED | Endpoint configured and frontend tests passed. Owner verification of actual receipt is pending. |
| R14 | LinkedIn profile links | PASS | Three exact owner-supplied HTTPS URLs on both pages. Independent public access unverified. |
| R15 | Startup-style presentation | PASS | Existing FinTech design, official transparent logo and product status labels reviewed. |
| R16 | No academic diagrams | PASS | Six public pages and the asset inventory reviewed. Visuals illustrate product workflows. |
| R17 | Responsive website | PASS | Six pages at nine widths in Chrome and Edge. |
| R18 | Working navigation and buttons | PASS | Local links and supported controls exercised. See Contact form submission for current test coverage and outstanding mailbox verification. |
| R19 | Public demo accessibility | NOT VERIFIED | The owner must provide the public prototype URL for signed-out verification. |
| R20 | Live submission URL | PASS | The public Home and Demo URLs worked over HTTPS. The current local refinements await release approval. |


### Local review · November 29, 2026

The current Home hero is text-only. Mission and Vision have no icons. The three linked portraits use the existing 336px square crops. All public app screenshots use responsive frames and preserve their original proportions. Navigation and media paths stay relative for repository-path hosting.

Chrome (repository subdirectory) and Edge (site root) passed all six pages at 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440 CSS pixels. Checks covered 181 rendered anchors, 50 distinct local destinations and resources, full-size screenshots, all three product tabs, ten feature disclosures, eight FAQs, keyboard activation, mobile navigation, reduced motion and no-script fallbacks. All nine contact requests were intercepted before delivery. Source checks passed for HTML nesting, IDs, labels, SVG references, CSS declarations and JavaScript syntax.

The root favicon uses the official artwork for browsers displaying an image as a standalone document. Chrome also requested the host’s root favicon outside the simulated repository subdirectory and received one 404. The site-root test loaded the icon successfully. The six HTML pages use explicit relative icon links.

## Manual testing checklist

- Open all six pages over HTTP and confirm their titles, navigation, active link and footer.
- Follow the Home calls to action, introduction-page links and footer links. Check that preview and workflow links land on the intended content.
- At 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440 pixels, check wrapping, card spacing and horizontal scrolling.
- Use Tab to reach Skip to content. Open the mobile menu with the keyboard, follow a link, then reopen it and press Escape to check focus return.
- Scroll to check the sticky header. Enable reduced motion and confirm content stays visible.
- Check the browser console and network panel for missing files. Block the CDNs and repeat the mobile menu check.
- Review preview labels, development status and contact destinations whenever product copy changes.
