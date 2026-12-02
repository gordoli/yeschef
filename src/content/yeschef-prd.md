# YesChef Product Requirements

**Version 1.1 · November 20, 2026 · Mock-first web build handoff for a Brooklyn pilot**

## Product summary

YesChef connects independent chefs, bakers, and home cooks with cafés, restaurants, bakeries, bars with kitchens, and specialty shops. A host can offer a kitchen shift, equipment, a service window, or support from its own crew. A host can also reserve a menu or display slot for a maker’s product and sell it through the shop. Customers get a public guide to what’s being served, by whom, and where to find it.

**Example.** A café hosts a guest chef for dinner after it closes for the day and quotes an oven, prep space, and four hours of server support. The same café can buy ten individually packaged cookies from an eligible local baker for Saturday morning, credit the baker on the counter, and reorder the following week if they sell.

**Launch proposal.** Start in two adjoining Brooklyn neighborhoods. Manually match a small cohort and run both formats with real terms and invoices. Lead with small wholesale counter placements to learn whether shops reorder. Run a limited number of pop-ups and host staffing packages in parallel to learn whether partners can coordinate them at a sustainable cost.

## Build brief

Build YesChef as a new, standalone web app using Next.js App Router, TypeScript, Tailwind, shadcn/ui, and Poppins. The first build runs locally with typed fixtures, simulated accounts, and browser-local demo state. Supabase Postgres, Auth, and Storage are planned for a later pilot integration. The first build requires zero database services, secrets, or environment variables. This document contains the design tokens and sample data the preview needs.

The first end-to-end flow is a maker requesting a 10-unit pastry slot, the shop quoting and accepting the terms, and the maker accepting the same quote. Show the shared status on both sides. Keep confirmation and public publishing gated on the operational requirements in this document. Then add the pop-up path with equipment and optional host crew, followed by the full pilot release checks.

### Root mocks directory

- Put the TypeScript data types and fixtures in a root-level `mocks/` directory beside `src/`. Use `mocks/types.ts` for actor and organization membership, venues, categories, formats, resources, availability, listings, products and batches, requests, offers and terms revisions, agreements, eligibility, payment status, appearances, and incidents. Represent applicable differences between formats with typed unions.
- Put deterministic records in `mocks/fixtures.ts`. Include maker Mina Park, a host at Juniper Café, and the opportunities and public appearance in the sample data below. Use invented people and venues throughout.
- Read and write mock data through one shared module or store. Use browser-local persistence so role switches and refreshes show the same request and offer. Keep fixture access and mutation rules out of presentation. The later Supabase integration should be able to replace the mock data source while preserving the UI’s typed contracts.
- Label role switching and simulated transitions as demo features. Public Explore previews use seeded confirmed appearances. Keep accepted requests pending review until a simulated operations transition satisfies demo confirmation requirements. In the first milestone, completing the pending-review flow is sufficient.

## Problem and opportunity

- **Makers** can build an audience on Instagram and still need a legal place to produce or serve, equipment they can count on, and a storefront customers can actually visit. A cook may need a staffed Saturday service. A baker with an approved product may only need a reliable place to sell ten units at a time.
- **Hosts** have assets they could put to work, such as an idle kitchen, a quiet evening, counter frontage, and staff capacity. They need control over who comes in, which equipment gets used, how much time it takes, and who owns checkout, cleanup, and customer issues.
- **Customers** want to know where a specific maker will be, when items go on sale, and whether they can walk in or need to reserve.

The core hypothesis is that clear terms and local matching turn one-off introductions into repeat paid collaborations. The pilot must measure willingness to pay, supply density, and repeat demand.

### Adjacent products

| Product                                             | What it helps users do                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [The Kitchen Door](https://www.thekitchendoor.com/) | Find commercial or commissary kitchens for rent.                                     |
| [Storefront](https://www.thestorefront.com/)        | Find short-term retail and event space.                                              |
| [Hotplate](https://www.hotplate.com/)               | Run food drops, take orders, and build a customer list.                              |
| [Faire](https://www.faire.com/)                     | Buy and sell wholesale inventory across retail categories, including food and drink. |
| [Outpost](https://www.eatoutpost.app/)              | Discover rotating NYC restaurant pop-ups at coffee shops and bars and order ahead.   |

Independent makers and shops can arrange kitchen or service bookings and small, local menu or counter placements in the same marketplace. The customer guide sends people to confirmed collaborations. Repeat orders, local density, and the cost of matching and verification are the tests of that position.

## Users and core jobs

| User                   | Core job                                                                                           | First cohort                                                                                                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Host                   | Fill an idle shift or offer a guest product with clear responsibilities and predictable economics. | Independent cafés, restaurants, and shops with eligible premises and an authorized operator.                                                                                                        |
| Maker                  | Find a compatible kitchen, a place to serve, or a shop willing to carry a product.                 | Independent chefs with a service concept, small bakeries, and eligible registered home processors. Home cooks pursuing commercial service can apply with an eligible production and operating plan. |
| Customer               | Find a guest maker or product and plan a visit.                                                    | Neighborhood regulars and people who already follow local makers.                                                                                                                                   |
| Marketplace operations | Review eligibility, resolve scheduling exceptions, track outcomes, and respond to incidents.       | One pilot lead with defined approval authority and a backup for live service windows.                                                                                                               |

## Marketplace formats

|                         | Pop-up or kitchen booking                                                                                                                         | Menu or counter placement                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What the host offers    | A defined window for production or service, with listed workstations, equipment, storage and optional crew support.                               | A defined display or menu slot, with the categories, quantity, and schedule the shop can handle.                                                                                         |
| What the maker proposes | Menu or production plan, preparation location, service style, volume, equipment, and crew needs.                                                  | Product or dish, production source, wholesale price, pack size, ingredients and allergens, delivery, and shelf life or service window.                                                   |
| Who pays whom           | For the pilot, the maker pays the host an agreed fixed fee for space and add-ons. The approved seller handles any customer transactions.          | For the pilot, the host buys an agreed batch at a per-unit wholesale price and resells it through its own POS. The host and maker agree how rejects, leftovers and spoilage are handled. |
| What customers see      | Approved public service shows the maker, venue, menu, date, hours and walk-in or reservation instructions. Production-only bookings stay private. | A co-branded page shows the product, shop, advertised availability window, and any shop-provided stock update.                                                                           |
| How it repeats          | Clone a prior booking, choose a new window, and reconfirm price, staff and eligibility.                                                           | Reorder a prior batch or set a proposed cadence. Each delivery in the pilot gets its own quantities and confirmation.                                                                    |

Menu placements can include a guest sandwich or other prepared dish from an eligible commercial source under a reviewed production and service plan. Start counter placements with small batches of eligible packaged baked goods. A placement can go live without the maker working the counter.

## MVP user journeys

### A chef books a pop-up

1. The host lists a Thursday evening with service capacity, access and cleanup times, included equipment, available add-ons, and base pricing.
2. The maker filters for the date, neighborhood, equipment, and type of service. They submit a proposed menu, prep location, headcount, and requested sous-chef or front-of-house support.
3. The host proposes an itemized quote, identifies the customer-facing seller, and states who provides ingredients, supervises service, handles checkout, and restores the space. Operations checks the proposed arrangement and required documents.
4. Both parties accept the same version of the terms. Once the applicable payment condition is satisfied, the booking becomes confirmed. Both receive the service plan and contacts. With both parties’ consent, they can publish a public event page.
5. After service, both sides report completion, costs or issues. The booking can be copied into a request for another date.

### A café carries ten baked goods

1. The café publishes a Saturday counter opening for ten units, a product category, a target wholesale range, and approved receiving hours. It can also invite an eligible maker to propose a batch.
2. The baker proposes ten packaged goods at an agreed unit price, submits required eligibility and product documentation, and provides the ingredient and allergen information, display instructions, and drop-off time.
3. Both accept a wholesale order covering delivery, acceptance criteria, payment due date, customer price if agreed, and responsibility for unsold or affected stock. Operations clears the arrangement.
4. The café records accepted units at drop-off and sells through its POS. A public listing tells customers when and where to buy. The café can mark the batch sold out.
5. The café reports units sold, unsold, damaged, or rejected as applicable and can reorder from the prior agreement. The maker receives the agreed wholesale payment for accepted units under the terms.

### A customer finds this weekend’s food

1. The customer opens the public guide or a link from either partner, then filters by date, neighborhood, or format.
2. They open a listing with the food, maker, venue, address, service or pickup window, indicated price if provided, and how to buy. They can get directions or follow the seller’s reservation link.
3. If the host reports a sellout or cancellation, the page reflects the change. A dated placement without live inventory displays its last availability update and sells while supplies last.

## Functional requirements and acceptance

P0 is required for the pilot. Operations can perform reviews and reconcile invoices manually. P1 follows evidence of repeat demand and sustained operational capacity.

| ID  | P0 requirement              | Acceptance                                                                                                                                                                                                                                                                                                                                                                     |
| --- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| R1  | Host and maker onboarding   | A host can create a venue with an authorized contact. A maker can show a portfolio, specialties, and production setup. Show indicative rates on published opportunity summaries. Restrict private contact details, eligibility evidence, production addresses, and negotiated rates to authorized roles.                                                                       |
| R2  | Listings and discovery      | Hosts can publish, pause, or archive opportunities after review. Anyone can search published opportunity summaries by neighborhood, dates, venue and food type, format, equipment, service capacity, and staffing availability as applicable. Require maker sign-in to submit a request. Hosts can browse opted-in maker profiles and invite them into a specific opportunity. |
| R3  | Space and equipment         | A host sets bookable windows, setup and cleanup buffers, capacity, included equipment, and restrictions. The maker sees what is included and any quoted equipment charges before accepting.                                                                                                                                                                                    |
| R4  | Host staff add-ons          | The host can quote a sous-chef, server, or other in-house support with duties, shift, headcount, price, and supervisor. Confirmation requires the host to approve coverage and applicable operating responsibilities. The host schedules and pays its own team.                                                                                                                |
| R5  | Placement capacity          | A host can define a counter or menu slot by product category, unit capacity and delivery window. A proposal exceeding the remaining units or overlapping an exclusive slot cannot be confirmed. A drop-off records accepted and rejected units and reasons.                                                                                                                    |
| R6  | Request and agreement       | Participants can propose, counter, decline, and withdraw. Both accept the same immutable terms version, including seller, scope, totals, payment schedule, cancellation terms and responsibilities. Editing after acceptance produces a revision that needs fresh approval.                                                                                                    |
| R7  | Availability and release    | A timed hold reserves the needed space, equipment, crew capacity or slot allocation. Competing confirmations cannot exceed available capacity. Expired or canceled holds release capacity. Time and cutoff displays use local venue time.                                                                                                                                      |
| R8  | Verification and operations | Operations can request evidence, approve or reject the proposed use, flag a material change, suspend an opportunity, and log a reason. Missing, invalid, or inapplicable required evidence blocks confirmation. Gate checks cover the collaboration dates.                                                                                                                     |
| R9  | Invoices and exceptions     | The agreement identifies the biller, due date, amount, and any prepayment. Operations can reconcile invoice references, payment, balance, refunds, and disputed amounts. A retry cannot record a second confirmation or create a second billable agreement.                                                                                                                    |
| R10 | Public guide and sharing    | Visitors can browse without signing in. Only approved and confirmed customer-facing activity can be published, with both parties’ consent. A canceled listing shows its status and drops out of upcoming results. Public pages display sellout or expiry when applicable.                                                                                                      |
| R11 | Notifications and support   | Email covers new requests, revised offers, hold expiry, confirmations, reminders, and material changes. Participants have a booking thread and a way to report cancellations, no-shows, safety concerns or payment issues. Operations can follow up with both parties.                                                                                                         |
| R12 | Completion and rebooking    | Operations can close a verified booking or delivery and track any unresolved exception. A participant can copy a completed collaboration into a new request with a new schedule and fresh approvals.                                                                                                                                                                           |

**P1 candidates.** Recurring reservations and standing orders, calendar sync, dedicated maker profiles with upcoming appearances, private partner feedback, and integrated invoicing and payouts. Consider consignment after shops can reliably report sell-through, returns, and payouts. Offer prep-only windows in the pilot through individually reviewed arrangements. Expand the standalone prep catalog once a repeatable supervised-use or shared-kitchen path is validated. Consumer ticketing, live POS inventory, delivery logistics, and an open staffing marketplace are later bets.

## Web screens and components

The home page opens in **Find a spot**. The primary header links are **Find a spot**, **Explore food**, and **Host workspace**. Show **My requests** to signed-in makers. Use a compact account menu for sign-in, onboarding, and switching an active organization.

### Main navigation and screens

| Tab or screen              | Who uses it                   | Content and primary action                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Find a spot**            | Makers                        | A search-led home page. Search by venue category (café, bakery, restaurant), what you are making (baked goods, bread or pizza, savory food), and desired dates. Narrow results by area or format (pop-up, prep kitchen, guest product). Use photographs and show city area, next availability, capacity, and rate or wholesale terms on each result. Open an opportunity for details. |
| **Opportunity details**    | Makers and invited businesses | Show venue photos, what is included, who can apply, available windows, capacity, equipment, crew options, and pricing. Show prep and service times separately when applicable. Start a request or propose a product and quantity.                                                                                                                                                     |
| **My requests**            | Makers                        | Show requests, quotes, and confirmed agreements in one place. Open the thread to respond, compare itemized terms, accept, cancel, or copy a previous agreement into a new request.                                                                                                                                                                                                    |
| **Host workspace**         | Hosts                         | Use **Listings**, **Requests**, and **Calendar** tabs. List an opening, edit availability and equipment, respond to a proposal, and see upcoming services or deliveries. Show the same slot, price, and request status the maker sees, with operational details for the host.                                                                                                         |
| **Explore**                | Diners                        | Browse confirmed public pop-ups and guest products by date or neighborhood. Open a shareable appearance page with the food, maker, host, when it is available, and how to buy. Use **Get directions**, **See menu**, or **Reserve** when the venue supplies the relevant link.                                                                                                        |
| **Account and onboarding** | Hosts and makers              | Sign in, select an organization or role, and submit the information needed for the proposed use. Preserve the selected opportunity when sign-in interrupts a request.                                                                                                                                                                                                                 |
| **Operations**             | Authorized staff              | See eligibility, payment, and incident queues, with access to the applicable booking, evidence, and audit history.                                                                                                                                                                                                                                                                    |

### Suggested routes and search behavior

| Route                                                    | Purpose                                                                                                                          |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                      | Find a spot. Show reviewed public opportunity summaries, with invite-only opportunities visible through the relevant invitation. |
| `/opportunities/[slug]`                                  | Opportunity details with available windows and a request CTA. Resume this page after sign-in.                                    |
| `/requests` and `/requests/[id]`                         | Maker request list and shared thread, terms, and status.                                                                         |
| `/host/listings`, `/host/requests`, and `/host/calendar` | Host listing management, incoming requests, and dated slots. A host opens a shared request by ID from their queue.               |
| `/explore` and `/explore/[slug]`                         | Anonymous public guide and shareable appearance detail.                                                                          |
| `/sign-in`, `/onboarding`, and `/ops`                    | Account entry, organization setup, and authorized operations queues.                                                             |

Keep venue type, food type, date range, neighborhood, and format in the URL so opening a listing and returning preserves the search. Use venue-local dates and inclusive date boundaries. Show only results with at least one selectable window in the range, and show the next matching window or remaining quantity in each result. Reject a range whose end precedes its start. Empty results explain how to clear filters. On narrow screens, stack core inputs and put secondary filters in a Sheet. On desktop, place core search and format chips directly above the photo grid.

### Visual direction and color palette

Use Airbnb as a reference for intuitive search and photo-led browsing. Give YesChef a distinct minimal retro look inspired by neighborhood cafés and bakeries. Use warm cream surfaces, poppy-red actions, butter-yellow and pickle-green labels, and real photos of food, counters, and working kitchens. Use Poppins across headings, body, and controls. Keep the wordmark and title compact, bring search near the top, and leave most of the page to photos and listing information. Use a restrained diner-style accent, such as a small checker stripe beside the page heading.

| Color    | Hex       | Use                                                                              |
| -------- | --------- | -------------------------------------------------------------------------------- |
| Poppy    | `#D83D32` | Primary actions and keyboard focus on light surfaces. Use Paper for button text. |
| Butter   | `#FFE29B` | Pop-up labels and occasional highlights. Use Espresso for text.                  |
| Pickle   | `#D5E4A3` | Guest goods labels and occasional highlights. Use Espresso for text.             |
| Espresso | `#29201D` | Primary text and high-emphasis icons.                                            |
| Cream    | `#FCF6EC` | Default page canvas.                                                             |
| Paper    | `#FFFFFF` | Cards, forms, and overlay surfaces.                                              |
| Coffee   | `#6B5851` | Secondary text and control outlines where a visible boundary matters.            |
| Crust    | `#DFD0C2` | Subtle dividers and decorative outlines.                                         |

### Theme file and component inventory

Put the palette, component roles, radii, and interaction states in `src/theme/marketplace.css`. Import it once from the app’s global stylesheet and map the variables to Tailwind and shadcn utilities. Load Poppins weights 400, 500, and 600 at the app layout. Use white text on Poppy for primary actions and deeper Poppy for text links on Cream and primary hover. Use Coffee for control borders when the boundary conveys meaning and Crust for decorative dividers. Pair every status with text and provide a visible focus ring. [shadcn/ui theming](https://ui.shadcn.com/docs/theming)

```css
:root {
  --poppy: #d83d32;
  --poppy-dark: #ba3127;
  --butter: #ffe29b;
  --pickle: #d5e4a3;
  --espresso: #29201d;
  --cream: #fcf6ec;
  --paper: #ffffff;
  --coffee: #6b5851;
  --crust: #dfd0c2;

  --background: var(--cream);
  --foreground: var(--espresso);
  --card: var(--paper);
  --card-foreground: var(--espresso);
  --popover: var(--paper);
  --popover-foreground: var(--espresso);
  --primary: var(--poppy);
  --primary-foreground: var(--paper);
  --primary-hover: var(--poppy-dark);
  --secondary: var(--butter);
  --secondary-foreground: var(--espresso);
  --muted: #f3eadd;
  --muted-foreground: var(--coffee);
  --accent: var(--pickle);
  --accent-foreground: var(--espresso);
  --destructive: #a52626;
  --border: var(--crust);
  --input: var(--coffee);
  --ring: var(--poppy);

  --format-popup: var(--butter);
  --format-placement: var(--pickle);
  --format-prep: var(--muted);
  --radius: 0.75rem;
  --radius-card: 1.125rem;
  --radius-pill: 999px;
  --space-section: clamp(1.5rem, 4vw, 3.5rem);
}
```

A primary button uses Poppy with a Paper label. A pop-up badge uses Butter with Espresso. A guest-product badge uses Pickle with Espresso. A prep badge uses the muted surface with Espresso. The white-on-Poppy pair measured 4.53:1 and Espresso on Cream measured 14.81:1.

| Area                         | shadcn primitives                                                         | Marketplace components                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Navigation                   | Navigation Menu, Tabs, Button, Dropdown Menu, Sheet                       | Public header, host workspace tabs, account switcher, mobile menu                                           |
| Search and discovery         | Combobox, Select, Popover, Calendar, Toggle Group, Badge, Skeleton, Empty | Search bar, date range, filter chips, photo-led result card, loading and no-results states                  |
| Listing details and requests | Card, Dialog, Sheet, Field, Input, Textarea, Checkbox, Accordion          | Opportunity gallery, equipment and crew options, slot picker, quote summary, request form                   |
| Host workspace               | Table, Tabs, Calendar, Alert, Badge, Alert Dialog                         | Listing editor, availability calendar, request queue, offer composer, confirmation and cancellation actions |
| Explore and operations       | Card, Badge, Alert, Dialog, Table                                         | Appearance card, availability notice, eligibility and incident queue                                        |

Use route links for main navigation, native labels for inputs, and visible focus states. Use dialogs for short details and actions. Use dedicated pages for longer listing edits and onboarding. [shadcn/ui components](https://ui.shadcn.com/docs/components)

### Screen anatomy

- **Maker home.** Start with the YesChef wordmark and the three primary links. Use **Find a spot** as the title. The desktop search bar has **Venue type**, **What are you making?**, **Available from**, **Available through**, and **Find spots**. Place **All spots**, **Counter slots**, **Pop-ups**, and **Prep kitchens** chips beneath it, with a neighborhood filter and a results count. Show three cards across on desktop and one on a narrow phone. A card reads photo → format → listing title → venue and neighborhood → next date and capacity → indicative price.
- **Maker detail and request.** Keep the photo, date picker, capacity, equipment, crew, and pricing near **Request this spot**. The counter form asks for product, quantity, preparation source, and drop-off. Pop-up and prep requests ask for proposed use, production source, headcount where relevant, and any requested add-ons. Show who pays whom and show an itemized estimated total before submission.
- **Host workspace.** Show an organization selector, venue name, and **Listings**, **Requests**, and **Calendar**. The Requests view has a queue on the left and a preview of the opportunity on the right. A row shows maker, concept, requested date, units or staff needs, proposed total, status, and relevant next action. On mobile, stack the queue and summary. The creator flow starts with choosing the listing format.
- **Diner guide.** Use the same photo-led cards for confirmed public collaborations. Give the maker and venue equal credit. Detail pages answer when, where, how to buy, and whether availability has changed.

### Sample data and demo walkthrough

Seed fictional records in `America/New_York`. For a deterministic preview, use November 20, 2026 as the demo clock or shift all fixtures by the same relative offset. Keep demo actors and data isolated from live accounts, bookings, and email.

| Shared record                                  | Search and maker detail                                                                                                                                                                           | Host view                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Juniper Café · Saturday pastry counter**     | Fort Greene café. Baked goods. December 5 and 12, 2026. Ten individually packaged units per window, $3 wholesale per accepted unit.                                                               | Receiving at 8:30 am, display 9 am–1 pm. Show allowed quantity, what the maker proposes, and the wholesale total due from the café. |
| **Ember Room · Sunday dinner pop-up**          | Clinton Hill restaurant. Savory plates or bread and pizza. December 6 and 13, 2026. $200 per service, oven and prep table included, optional front-of-house support for $120. Capacity 24 guests. | Prep access at 4 pm, service 6–9 pm, cleanup through 10 pm. Show staffed and unstaffed rates, schedule, and crew requested.         |
| **Morning Loaf · Bakery prep shift**           | Fort Greene bakery. Baked goods or bread and pizza. December 4 and 11, 2026. $140 per four-hour shift, one workstation, deck oven, mixer, and racks.                                              | Window 8 am–noon. Show the equipment, production plan, and that this is prep-only.                                                  |
| **Crumb & Seed at Juniper Café · Guest goods** | Public appearance on December 19, 2026. Sesame shortbread for $6 at the counter, while supplies last.                                                                                             | Separate confirmed batch. Include consumer hours, allergen information, and a sold-out action.                                      |

As **Mina Park**, filter to a café, baked goods, and December 5. Open Juniper Café and propose ten cardamom shortbreads. Switch to the Juniper host and send a $30 wholesale offer. Return to Mina’s **My requests** and accept. Both sides show **Accepted · review pending** until the pilot gates pass. A separate ops action in the isolated preview can demonstrate confirmation. Open **Explore food** to see the seeded public batch. Also exercise Ember Room with optional crew and verify the maker’s estimated booking total is $320.

## Agreements and operating rules

- **Booking lifecycle.** Request → offer and optional timed hold → both parties accept terms → eligibility and payment conditions satisfied → confirmed → delivered or served → completed. For an offer that uses a hold, reserve its resources until the stated expiry. Accepting an offer changes the request to pending confirmation. Check capacity, latest acceptance by both parties, eligibility, and any required prepayment at confirmation. Declined, withdrawn, expired, canceled, and disputed outcomes have explicit reasons. A dispute keeps its original agreement, invoice and evidence intact.
- **Changes.** A material change to the maker, menu, prep site, venue, service time, crew, or equipment triggers review of the affected requirements. Participants approve any changed terms. The original confirmed reservation remains the capacity reference until amended or canceled. Operations can stop affected service and unpublish the customer listing immediately.
- **Terms.** The booking record identifies the permit holder, on-site lead, seller, customer support contact, biller, access and supervision, equipment care, cleanup, property damage, and cancellation/refund rules. Placement terms add order quantities, acceptance criteria, storage, labeling and allergens, shelf life, stock disposition, and who handles a recall. Confirmed terms are available to both sides.
- **Canceled or partial service.** Operators mark a cancellation, partial delivery, equipment outage, or missing crew in the booking. Operations records the disposition using the accepted terms, updates customer-facing pages, and alerts participants. If a different staffing or equipment plan changes the agreed scope, the participants must accept it before service.
- **Food incident.** Hosts and makers have an emergency contact and a way to report an allergen discrepancy, illness complaint, or recall. Operations can pause related listings, preserve the batch and distribution record, notify affected partners, and route required follow-up to the responsible operator. The pilot must rehearse this process before the first public listing.

## Eligibility and insurance

| Use case                                       | Brooklyn pilot review                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home-processed baked goods sold through a shop | New York State says registered home processors may wholesale eligible goods to in-state cafés, restaurants and other facilities. Verify the registration, production address, specific product, and compliant packaging and labeling. Finished foods requiring refrigeration fall outside this exemption. Verify that the receiving shop can sell the product under its operating arrangement. [New York State Home Processing](https://agriculture.ny.gov/food-safety/home-processing)                                                                         |
| Production using host space                    | NYC describes both permitted shared kitchens and supervised use of a permitted restaurant kitchen. Review the actual operator, supervision, production location, intended sale, and the maker’s permits or other eligibility under the applicable arrangement. [NYC Shared Kitchens](https://nyc-business.nyc.gov/nycbusiness/description/shared-kitchens)                                                                                                                                                                                                      |
| Public pop-up or guest menu item               | Review who prepares, serves, and sells the food and which permits and supervision cover the venue and activity. NYC’s temporary-event rules apply to qualifying events. Have the responsible party verify event-specific requirements, including sponsor obligations where applicable. [NYC Food Service Establishment Permit](https://nyc-business.nyc.gov/nycbusiness/description/food-service-establishment-permit), [NYC Food Vending at Temporary Events](https://www.nyc.gov/site/doh/business/food-operators/temporary-food-service-establishments.page) |

Before accepting live bookings, counsel and an insurance broker should review the approved deal templates and set evidence requirements by format. Review general and product liability, venue and lease permission, equipment damage, required insurance endorsements, and responsibility for workers and supervision. Treat in-house staff as a host-provided service package contingent on that review. The pilot has no standalone worker marketplace or platform-issued coverage. Operations should store the evidence type, scope, reviewer, decision, and expiration when applicable. The pilot excludes alcohol service and unreviewed production or selling arrangements.

## Business model and unit economics

- **Pilot terms.** Use fixed venue fees for bookings and firm wholesale orders for placements. The parties invoice and settle directly. YesChef records the agreed amounts and settlement status. Customer sales run through the designated seller’s existing POS or external checkout.
- **Revenue test.** Test a transparent, separately invoiced platform fee on selected agreements after an initial cohort has completed its first deal, with the fee disclosed before agreement. Compare willingness to pay for a fixed booking fee versus a percentage fee. On small placements, measure whether repeat orders support a per-order fee or a monthly host plan. Track fee conversion, gross contribution, and off-platform repeat deals.
- **Booking example.** A four-hour slot costs $200, equipment rental $40, and host crew support $120. The maker pays the host $360 before ingredients, maker labor, or any platform fee. Host contribution depends on its incremental labor, cleaning, and operating costs. The maker’s event contribution depends on its own costs and customer sales if it is the designated seller.
- **Placement example.** A café accepts ten units at $3 each and owes the baker $30. If it sells eight at $6, retail revenue is $48 and gross contribution is $18 before labor, POS fees, and other costs. This assumes the two leftover units have no recoverable value and no platform fee. The baker’s contribution is the $30 less its own production and delivery costs.
- **Platform contribution.** Track fee revenue less payment costs, refunds or credits borne by the platform, and variable review and support costs. Track time spent per deal, including unpaid manual support. Flat wholesale fees on a single $30 order have limited room to cover manual operations, so measure repeat order size and support time before pricing broadly.

## Measurement and pilot targets

**Primary metric.** Completed paid collaborations per week, reported by format. Count one confirmed agreement per service window or accepted delivery after verified fulfillment and payment. Track awaiting-payment deals separately. Exclude free tests, cancellations, duplicates, and fully refunded or unresolved disputed deals.

| Metric                         | Proposed pilot target                                                                                                                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Active local supply and demand | Onboard 10 reviewed hosts and 25 eligible makers. An active host has a bookable window or placement in the following 30 days.                                                                                       |
| Completed volume               | At least 20 paid collaborations in eight live weeks, including at least 5 bookings and 10 placements.                                                                                                               |
| Time to host response          | Median first substantive response within 2 business days for eligible requests.                                                                                                                                     |
| Repeat demand                  | At least 30% of activated hosts and 30% of activated makers complete a second collaboration within 30 days of their first paid completion. Use only cohorts with 30 days of follow-up and report counts with rates. |
| Reliability                    | At least 90% of confirmed collaborations due during the pilot are fulfilled as agreed or through a mutually accepted amendment. Report cancellations, no-shows and partial fulfillment separately.                  |
| Operations effort              | Median hands-on review and coordination time of 30 minutes or less for repeat deals over the final two weeks. Track first deals separately.                                                                         |
| Safety and access              | Required evidence on every confirmed deal. Review all reported safety or access-control incidents before expanding.                                                                                                 |

Measure listing publish, search with and without results, request submission, host response, agreement acceptance, hold expiry, confirmation, fulfillment, payment reconciliation, cancellation, reorder, public page view, and directions or reservation clicks. A click signals intent to visit. Track business-to-business transaction value separately for booking charges and wholesale orders, excluding retail POS sales, tax and platform fees.

## Launch plan and decision gates

| Phase                    | Work                                                                                                                                                                                                                              | Exit criteria                                                                                                                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recruit and qualify      | Interview hosts and makers in two adjoining neighborhoods. Recruit cafés for batch trials and venues with real off-hours service windows. Review the first menu types, production routes, insurance requirements, and agreements. | Five hosts have dated opportunities, matched makers can supply them, and each format has at least one reviewed operating template.                                                                         |
| Run a concierge pilot    | Handle the first agreements, holds, evidence review, and invoice tracking manually. Publish a simple weekend guide once there are confirmed collaborations. Ask partners for actual sales, labor, and rebooking data.             | Complete and reconcile at least three paid collaborations in each format. Document why deals failed to match or fell through.                                                                              |
| Open self-serve requests | Let participants create profiles, search listings and request slots while operations reviews proposed uses. Grow toward the initial cohort targets. Share public pages through makers, venues, and neighborhood channels.         | Meet the eight-week volume, reliability and repeat targets before expanding the neighborhood footprint. If one format underperforms, run a smaller follow-up on the specific blocker before adding supply. |

The eight-week measurement window begins with the first live deal and includes the concierge phase. Bookings with later settlement dates and repeat cohorts that need more follow-up are evaluated once those windows close.

## Data, permissions, and quality

The following database and security requirements apply to the later live pilot. Use Supabase migrations for schema changes. Enforce active organization membership and role permissions through server authorization and database row-level security. Use private Storage for eligibility documents with time-limited access and keep listing photography separate. Run slot confirmation and capacity allocation inside a database transaction keyed to the current accepted terms and request. Track booking status, payment status, and publication status independently so a late invoice or a canceled appearance does not overwrite the agreement history.

- **Records.** User and organization membership, venue, maker profile, resource and availability, listing, product and batch, request and offer, accepted terms version, booking or order, eligibility evidence, payment reference, public listing, and incident. Store money in minor units, keep a venue time zone, and snapshot agreed prices, roles, resources, and policies.
- **Access.** Anonymous visitors see published customer information. Participants can view their own organization’s listings and the agreements they are party to. An opted-in maker portfolio can be shared without disclosing production or home addresses. Only authorized operations staff can review private eligibility evidence. Role assignment and all status changes are enforced server-side with an audit trail. Limit document access and define retention before collecting evidence.
- **Reliability.** Confirm resource availability and the current accepted terms version in one server-side transaction. Scope every mutation to the authorized organization. Repeated submissions and delayed email delivery must preserve a single booking and a recoverable status. Keep private venue and maker data out of public search, previews, and analytics payloads. Validate uploaded file types and sizes.
- **Experience.** Deliver a mobile-first website. Make browse, request, accept, cancel, and report flows keyboard accessible. Use explicit labels for dates, totals, and conditions. Give users an on-screen confirmation and a durable agreement link if an email is delayed.
- **Release checks.** Exercise concurrent claims on the last slot, stale quote acceptance, expiring evidence, revoked holds, partial fulfillment, and partner cross-account access. Verify that canceling or suspending a public event removes it from discovery, updates its direct link, and queues partner notifications.

## Implementation order and release acceptance

1. **Foundation and preview.** Set up the Next.js app, theme, accessible primitives, route entry points, and mobile layout. Add root `mocks/` types and fixtures. Build maker search, details, and the public guide from the shared mock data model.
2. **Counter placement.** Build and verify the mock maker request, host offer, and maker acceptance across the two role views. Extend the flow with listing management, eligibility review, capacity allocation, and manual payment reconciliation for the pilot.
3. **Pop-ups and production.** Add reservable space and equipment, service buffers, optional host crew, and production-only windows. Validate overlap and required evidence for the exact place and collaboration window.
4. **Pilot readiness.** Add public appearance publishing with consent, email notifications, exception handling, and reordering. Review operations workflows and launch criteria before accepting live activity.

| Check                                                       | Expected result                                                                                                                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Search by café, baked goods, and December 5 in the fixture  | Juniper Café appears. Returning from its detail preserves search. A range outside the fixture shows the empty state.                                                    |
| Send a ten-unit request and accept the $30 host offer       | Both sides see the same amount, date, and terms revision. The café owes the maker. Acceptance leaves the request pending the confirmation gates.                        |
| Request Ember Room with front-of-house support              | Show the $200 base and $120 add-on separately and a $320 total. The maker owes the host.                                                                                |
| Two requests compete for the last slot                      | At most one confirmation succeeds. The losing request gets a clear reason and a way to choose another window. Retries cannot duplicate confirmation or payment records. |
| A host revises terms after acceptance                       | The older version remains readable. Confirmation requires acceptance of the new version and re-review of affected requirements.                                         |
| Required evidence expires before the event                  | Confirmation is blocked with a review status. Suspending a previously published event removes it from upcoming discovery and updates its direct link.                   |
| Anonymous visitor or unrelated user opens a private request | Access is denied by server policy. Public pages and search responses omit private files, messages, and home addresses.                                                  |
| Host marks a guest product sold out or a pop-up canceled    | The public detail shows the new status and the consumer action updates accordingly.                                                                                     |
| Use a phone and keyboard                                    | Search, read details, submit a request, and respond to an offer without horizontal scrolling or losing visible focus.                                                   |

## Decisions to validate

| Decision                                                   | Evidence to collect                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Which neighborhoods and host types provide enough density? | Dated windows, venue capacity and eligible makers who can fulfill nearby.                  |
| Which format deserves more product investment?             | Repeat behavior and contribution by format, including ops time.                            |
| Which pop-up seller and staff arrangements can scale?      | Counsel and broker review, host willingness, crew coverage and actual coordination effort. |
| What makes a menu placement worth repeating?               | Sell-through, spoilage, delivery costs, shop margin and maker reorder intent.              |
| What payment terms will users accept?                      | Deposits, timing, late payments, refunds, and willingness to pay an explicit platform fee. |
