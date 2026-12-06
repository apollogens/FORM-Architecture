# FORM product specification

## Purpose and audience

FORM is an English-language portfolio for a fictional architecture studio. It helps prospective clients, public-sector commissioners, and collaborators assess the studio’s work, understand its practice, and find contact information.

## Pages and user flows

| Page | Content and primary action |
| --- | --- |
| Home | FORM wordmark, studio descriptor, and a selection of projects with photography and drawings. Open a featured project or follow “View all projects” to Projects. |
| Projects | Introductory copy, category filters, a featured project, and an index of project previews with title, year, and category. Select a category or open a project. |
| Project Details | One direct URL per listed project with its title, year, category, short description, and imagery or drawings. Provide a link back to Projects. The composition is pending. |
| About | Studio introduction, architectural photography, practice figures, disciplines, and the studio’s approach. “Our approach” links to the approach content on the page. |
| Contact | Display the demo email, phone, and office location. “Get in touch” opens an email draft. The map treatment is pending. |

The shared header and footer link to Home, Projects, About, and Contact. Mark the current top-level page in navigation. The footer includes studio identity, services, and copyright. Social links require approved destinations. The newsletter area in the reference requires a content decision before implementation.

The Home phase presents the two featured projects and the index callout. Their destinations become active when the Projects index and detail pages are implemented.

## Project filtering

- Start with **All Projects** selected. The other options are **Architecture**, **Interiors**, and **Urban Design**. Apply one selection at a time without a page reload or a change to the order of matching entries.
- Display the number of published entries for each option. The reference counts (12, 6, 4, and 2) illustrate the layout. The published catalog determines the counts.
- Expose the selected filter visually and programmatically. Keep focus on the activated control and announce the result count. Without JavaScript, the full index and every project link remain available.

## Fictional content

Use the reference names Courtyard House (2024, Architecture), Civic Gallery (2023, Interiors), and Riverside Pavilion (2023, Architecture) as fictional examples. The final catalog, imagery, descriptions, and practice figures are pending. Include at least one entry in each category so every filter can be verified against published content.

Identify the Contact details as demo content. Use `hello@form.example`, `+33 1 99 00 01 26`, and `FORM Studio, Paris, France` without a street address. The email and phone links demonstrate their respective device actions. Delivery and a staffed office are outside the demo scope. [Arcep’s reserved range for fictional numbers](https://www.arcep.fr/uploads/tx_gsavis/22-1583.pdf?v=1678698700#page=83)

## Acceptance criteria

1. Every page and listed project loads directly from static hosting. Internal navigation resolves, featured work opens its matching detail page, and the detail page links back to the index. Pages and core links work with JavaScript disabled.
2. With JavaScript enabled, each category shows exactly its matching entries. All Projects restores the full index. Displayed counts match the catalog, and keyboard and pointer input produce the same results.
3. Check every page type at 320, 768, and 1440 CSS pixels. There is no horizontal page overflow, clipped essential content, or overlap between controls. Grids reflow, images fit their containers, and reading and focus order remain logical. These widths are acceptance samples. Breakpoints and compositions are pending.
4. Each page has a unique title, one descriptive main heading, semantic landmarks, and a skip link. All interactive controls have accessible names and visible focus. Meaningful images have descriptive alternatives, and decorative images have empty alternatives. Text contrast is at least 4.5:1 for regular text and 3:1 for large text. Reduced-motion preferences suppress nonessential transitions. [WCAG 2.2](https://www.w3.org/TR/2023/REC-WCAG22-20231005/)
5. Contact displays the demo values. Inspect `mailto:` and `tel:` targets without sending or dialing. A Chromium run reports no uncaught page errors or failed local asset requests. The site has zero npm runtime dependencies.

## Out of scope

Backend services, CMS, accounts, collection or storage of form submissions, newsletter signup, analytics, project search, and interactive map integration are outside this release.
