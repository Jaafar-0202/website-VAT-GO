# VAT-GO website

This six-page static website introduces VAT-GO’s planned VAT and financial management platform for Bahrain. Phase 3 adds a feature explorer, an interactive concept walkthrough and a contact form prepared for owner configuration.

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
- **Footer.** Edit the footer template in `main.js` for the description, solution links and contact details. Replace the plain-text email and LinkedIn placeholders when the real destinations are ready. JavaScript supplies the current year.
- **Content.** Edit each page’s main element, title and meta description in its HTML file. Keep prototype and development status visible beside the capability it describes.

## Phase 1 delivery

Home includes the hero and dashboard concept, four value statements, the problem and approach, three planned solutions, six feature highlights, a four-step workflow, a demo introduction, a final call to action and the shared footer. All six pages use the sticky header, current-page indicator, mobile menu, skip link and keyboard focus styling. Reveal effects respect reduced-motion preferences.

## Phase 2 delivery

**About Us** includes the page introduction, story and product vision graphic, mission and vision, six objectives, four values, three team profiles and a closing invitation to explore Solutions.

**Solutions** includes the page introduction, audience overview, business workspace, consumer app, independent reporting concept, ecosystem workflow, product rationale and demo invitation. Each concept preview has a caption. Preserve the distinction between planned features, work in development and verified availability when revising copy.

### Maintaining the new pages

- Edit names and roles in the `.profile-card` articles in `about.html`. To add an official photo, place it under `assets/images/` and replace the initials span with an image using `class="profile-avatar"`, explicit width and height, and empty alt text when the adjacent heading identifies the person. Add a named profile link only when its destination is verified.
- Edit product descriptions and capability lists in `solutions.html`. Keep the section IDs `business`, `consumer` and `authority` aligned with the overview links.
- To use a verified product screenshot, replace the mock interface inside its `.product-study` figure with a responsive image using Bootstrap’s `img-fluid` class. Supply intrinsic dimensions and descriptive alt text, then update the caption to identify the actual screen and prototype status.
- Shared layouts use `.chapter-split`, `.chapter-pair` and `.chapter-trio`. The pages reuse the existing design tokens, buttons, feature cards, workflow steps and scroll-reveal behavior.

## Phase 3 delivery

- **Features** groups ten capabilities into financial management, VAT management, intelligent analysis and connected experiences. Visitors can filter the cards by category or restore all ten. The invoice example, AI preview and audience cards explain the intended workflows and development status.
- **Demo** links three experiences. The business walkthrough follows fictional invoice INV-014 through Dashboard, Invoice, VAT Review and Reporting. Direct step buttons and Previous/Next update the visible panel and announce the current step. The consumer wallet uses native disclosures for receipt and warranty details. The authority card opens the independent reporting concept on Solutions.
- **Contact** includes inquiry guidance, the four required fields, an optional inquiry type, a privacy note and an explicit delivery status. Native HTML validation handles missing fields and malformed email addresses.

Feature cards (`.catalog-card`), category controls (`.filter-controls`), walkthrough panels (`.walk-panel`) and contact fields (`.inquiry-fields`) use the shared stylesheet. Edit the cards and panels in their HTML pages. Keep category keys and walkthrough control targets aligned with their content. With JavaScript disabled, all feature cards and all four walkthrough panels are visible in reading order.

### Publish a verified prototype or product media

The supplied consumer design reference does not establish public prototype access. To publish an approved flow, open it in Figma presentation view, choose **Share prototype**, set the intended public view permissions, and copy the actual prototype link and official embed code. Test both in a signed-out browser. [Figma’s prototype embedding guide](https://help.figma.com/hc/en-us/articles/360039827134-Embed-files-and-prototypes)

Add the link and embed at the marked location in `demo.html#consumer-preview`. Give the iframe a descriptive title and `loading="lazy"`. Use a full-width wrapper with a mobile-friendly aspect ratio to reserve its space. Include an **Open Prototype** link outside the iframe with `target="_blank" rel="noopener noreferrer"`. Update the experience label after verifying that a visitor can complete the intended flow without a private account.

For approved screenshots, replace the illustrated figure content with a responsive image, intrinsic dimensions, descriptive alt text and an accurate caption. For an approved recording, provide native video controls and captions for speech. The current product visuals use illustrative HTML, CSS and SVG.

### Activate contact delivery

1. Create the project’s domain mailbox. In an owner-controlled Formspree account, verify the account email, create a form, select the intended recipient and copy the form-specific HTTPS endpoint from **Integration**. [Formspree HTML form instructions](https://help.formspree.io/articles/building-your-form/building-an-html-form/)
2. The single activation point is the opening `<form id="inquiry-form">` element in `contact.html`. Set its `action` to the copied endpoint and change `method="dialog"` to `method="post"`. Currently the dialog method performs no network submission. The stylesheet shows the send button for a form with a POST method and an action. Native submission and provider feedback work independently of site JavaScript. Only the public endpoint belongs in the HTML.
3. Keep the named email field and the hidden `_gotcha` input. The latter is a provider-supported spam filter. [Formspree honeypot documentation](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering)
4. On the hosted HTTPS page, check missing-field and invalid-email feedback. Send one authorized test inquiry with a unique subject to the owner’s mailbox. Check the provider response, dashboard record, mailbox delivery and reply address. Repeat the native form check with JavaScript disabled. Mark delivery verified only after receipt.
5. Add the confirmed domain address as a `mailto:` link in `contact.html#contact-channels`. Add each verified LinkedIn URL there using its team member’s name. Once confirmed, update the contact text in the shared footer and its HTML-only fallbacks.

### Phase 4 launch checklist

- [x] Six local pages, filterable catalog, guided business walkthrough, consumer record preview and reporting concept.
- [ ] Confirm ownership of the chosen domain, deploy the static project at the web root, configure DNS and verify HTTPS.
- [ ] Provision the professional domain mailbox, activate the real Formspree endpoint and verify delivery from the public contact page.
- [ ] Supply the team’s verified LinkedIn URLs and check their public destinations.
- [ ] Verify the walkthrough on the public site and supply the public consumer prototype link/embed. Add approved screenshots or video when available.
- [ ] Complete final signed-out, physical-device, cross-browser and assistive-technology checks before submission.

## Phase 2 verification

All six pages passed Chrome layout checks at 320, 375, 768, 1024 and 1440 CSS pixels. Checks covered page overflow, spacing between controls, team cards, product previews, the transparent logos and both site icons. All 42 distinct local URLs and fragments resolved. The four Solutions jump links cleared the sticky header at every tested width.

Home and Phase 2 CTA destinations, keyboard skip links, mobile menu opening, Escape focus return, reduced motion and JavaScript-disabled navigation passed. The shared script passed syntax checking and Chrome reported no console errors. Desktop and phone-width screenshots were reviewed. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Phase 3 verification

Chrome passed layout and overflow checks on all six pages at 320, 375, 768, 1024 and 1440 CSS pixels. All 44 local URLs and fragments resolved. All 12 navbar and footer quick links reached their destinations. The existing CTAs, mobile menu, Escape focus return, reduced motion, transparent branding, Bootstrap and font resources passed regression checks. Desktop and phone-width screenshots were inspected.

Keyboard checks covered category selection and reset (3/2/2/3 features by category), walkthrough step selection and boundaries, wallet disclosures, visible focus and skip links. With scripts disabled, navigation, all ten feature cards and all four walkthrough panels remained available. The shared JavaScript passed syntax checking and the browser reported no console errors.

Native validation caught empty required fields and malformed email. A valid sample triggered zero POST requests in the unconfigured state. With a temporary local destination in the browser and page JavaScript disabled, native submission produced a POST containing the expected named fields. The browser intercepted it before delivery. Actual Formspree receipt, domain email delivery, public Figma access, LinkedIn destinations and hosted HTTPS operation still need owner configuration and verification. Physical-device, Safari, Firefox and screen-reader testing remain open.

## Manual testing checklist

- Open all six pages over HTTP and confirm their titles, navigation, active link and footer.
- Follow the Home calls to action, introduction-page links and footer links. Check that preview and workflow links land on the intended content.
- At 320, 375, 768, 1024 and 1440 pixels, check wrapping, card spacing and horizontal scrolling.
- Use Tab to reach Skip to content. Open the mobile menu with the keyboard, follow a link, then reopen it and press Escape to check focus return.
- Scroll to check the sticky header. Enable reduced motion and confirm content stays visible.
- Check the browser console and network panel for missing files. Block the CDNs and repeat the mobile menu check.
- Review preview labels, development status and contact placeholders whenever product copy changes.
