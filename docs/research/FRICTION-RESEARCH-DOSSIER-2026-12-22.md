# Friction Research Dossier 1 — User Friction That Drives Negative Reviews

Owner direction: 2026-12-22. External research, in depth, on the specific user friction that drives negative reviews in the product classes the tracker stands beside: inventory and asset management apps, warehouse and parts-catalogue software, maintenance and CMMS tools, SMB ERP-adjacent tools, and games with inventory, base-building, or logistics systems. The same depth is carried for text, for components, and for controls placement. The comparative question runs throughout: what drives a lowly rated app or game versus a competitor with a large user count.

## Method and evidence discipline

First-party sources first: app-store and Steam review text, G2 and Capterra verified reviews, vendor changelogs, patch notes, release notes, and vendor help documentation. Listicles and comparison pages were used only as pointers to primary evidence and are marked where they carry a claim. Every friction item sits under exactly one intent, stated on its face. Source strength is marked per item: **strong** (multiple independent sources, or a vendor admission against interest corroborated by reviews), **single-source** (one review, one changelog, one study), **thin** (a secondary summary, a small sample, or a designer's own case study). Where the evidence ran thin, the gap is named in the closing evidence-gaps section rather than padded. Ratings are as reported on the review surfaces in late-2026 crawls and are cited as such.

Two structural findings precede the detail, because they condition how every rating in this dossier should be read:

1. **The store rating and the review-site rating measure different users.** inFlow: Google Play 3.6 against Capterra 4.6. Asset Panda: G2 near 4.0 against Capterra 4.6. Sortly: Trustpilot 2.0 against Capterra 4.5. Fiix: desktop product 4.5 to 4.6 on G2 and Capterra, mobile app 2.8 on the App Store and 3.2 on Google Play. Managers and planners review on G2 and Capterra; the people who scan, count, get logged out, and lose entered work review on the app stores, and they run about a star angrier. A product's aggregate can be healthy while its field experience is failing.
2. **The winners' residual complaints are depth complaints; the losers' are loss-of-work complaints.** MaintainX and Limble (both 4.8 on G2 and Capterra) are criticised for reporting depth, tier gating, and multi-site limits. The low-rated products are criticised for work destroyed: offline changes discarded, entered work orders lost, counts that cannot be corrected. Loss-of-work friction is the class that produces one-star reviews with churn language; depth friction produces four-star reviews with a con list.

---

# Part 1 — Friction grouped by intent

## Intent 1 — Find or locate an item

### FR-01. Exact-name-only search returns nothing for an item that exists
- **Complaint in users' terms:** Asset Panda, Capterra, February 2026: "The search bar in asset panda is almost completely useless unless you know exactly what the name of the cable is that you are searching for and will not provide related searches." Zoho, G2: "Product searching is quite difficult. There is no option of tags. We have to search the entire list." Odoo, G2: search "can be tricky, especially with sub-parts, or items with similar part numbers." Findability failure is Asset Panda's first-named complaint theme across its 2026 reviews.
- **Solved by:** Snap-on EPC 5's OneSearch, a single box accepting part name, number, PNC, partial number, and synonym, with type-to-narrow, marketed as the headline feature. Klei's ONI March 2025 QoL update: "smarter search function in the build menu and Research screen. It uses fuzzy search, synonym matching and even initialism," matching category and recipes as well.
- **Strength:** strong.

### FR-02. Search fails on part-number formatting
- **Complaint in users' terms:** Typing `AMP4CH70VB` or `amp 4ch 70v b` for a stored `AMP-4CH-70V-B` returns zero. Baymard's 2026 B2B benchmark (Future Electronics, RS, Onsemi, Newark, Vishay, NXP): 56% of sites fail to adequately support search needs; the stated outcome is that the buyer "concludes you don't carry the item and calls a sales rep or buys from a competitor." inFlow's changelog carries the barcode form of the same failure: a vendor's 14-digit barcode saved whole, so rescanning it did not find the product. NetSuite's mobile search requires a `%` prefix character before the string, reviewers asking to "just type into the search box."
- **Solved by:** inFlow's November 2026 fix normalises 14-digit barcodes to the matching 13-digit form on save, on web and mobile. The B2B prescription evidenced across the benchmark: normalise case and strip separators on both the stored number and the query, index manufacturer part number, internal SKU, UPC/EAN, customer part number, and retired-number cross-references, and match on prefixes.
- **Strength:** strong.

### FR-03. The search box clears the query, and filters reset on return
- **Complaint in users' terms:** Baymard: 37% of sites do not persist the user's search query on the results page (33% desktop, 42% mobile), forcing full retyping across the 3 to 5 query iterations users typically make. Maxpanda CMMS: "the filters always need readjusting when refreshing the page, as they never revert to the previous state." Poshmark sellers reapply the same filters after every single relisting. MapGenie: "Filters reset every 20 minutes."
- **Solved by:** No vendor fix evidenced for the named products. The benchmark prescription: persist the query in the box on the results page, and persist applied filters across refresh, back-navigation, and return from a detail view.
- **Strength:** strong for the benchmark leg; single-source per product, with the pattern repeating across four unrelated products.

### FR-04. Autocomplete that cannot handle a typo or a synonym
- **Complaint in users' terms:** Baymard's 2026 search benchmark (170+ sites): 80% offer autocomplete, only 19% implement it correctly; 69% do not handle close misspellings in autocomplete; 58% do not copy the highlighted suggestion into the field; 94% do not let mobile shoppers search within the current category. Shoppers trust the first suggestion, so a misspelling leaves them "unable to find" a stocked product and misreading the catalogue.
- **Solved by:** The benchmark's evidenced good form: suggestions carrying product thumbnails, price, and category matches rather than text strings only; typo tolerance and synonym mapping in the index, not only the dropdown.
- **Strength:** strong.

### FR-05. Record search collapses when the database grows
- **Complaint in users' terms:** UpKeep's second-ranked G2 con (10 mentions): "searching records cumbersome," users wanting "more flexible filters and sorting to organize work orders." Fracttal, G2: "search and filtering ineffective, imprecise" (8 mentions). eMaint: reports force users to "search alphabetically down a list." ServiceChannel: users report "having to search a work order twice for it to show up." The pattern's timing matters: it appears when the database grows, which is after adoption succeeds.
- **Solved by:** MaintainX's Parts Search (general availability, November 2026, vendor help centre): relevance ranking with match highlighting, a search that respects active filters (v5.35, August 2026), and added part filters for name, barcode/QR, and above-max stock (v5.41, September 2026).
- **Strength:** strong.

### FR-06. A shipped inventory with no search or filter at all
- **Complaint in users' terms:** Diablo IV's launch stash was manual tab browsing only, with forum demand for search by affix, aspect, rarity, and name running from launch. Inventory management was a headline complaint for the game's first four months.
- **Solved by:** Blizzard, Patch 1.2.0, Season of Blood, 17 October 2023: "The Stash can now be searched and filtered," items markable as Favorite (protected from sale and salvage) or Junk, same-Aspect items grouped when sorted. Season 4 added Item Power filtering through the search bar with per-tab match counts.
- **Strength:** strong (vendor patch notes plus multiple outlets).

### FR-07. Newly arrived items are not flagged, so finding means remembering
- **Complaint in users' terms:** The fix's framing in both cases defines the friction: in a large accumulated inventory, what just arrived is indistinguishable from what was always there.
- **Solved by:** No Man's Sky, Prisms 3.5 (2021): new-item icons on inventory tabs so the player can find what they just picked up. The Sims 4, Update 1.116.202.1030, 1 July 2025: inventory sort by New as the default, with a badge on new items, extended to object inventories.
- **Strength:** strong (both are first-party patch records; the complaint side is implied by the fix rather than quoted).

### FR-08. Search parity missing on the mobile build
- **Complaint in users' terms:** Sortly, Capterra: "many functions, such as search for tags are not available on the mobile version," with a second review complaining about searching while scanning within a folder. The desktop search exists; the field build, where the search is needed, does not have it.
- **Solved by:** No fix in the sources. The positive contrast in the same review pool: eTurns praised on G2 for letting users "search for any part number based on any data that is entered in the fields," with customisable columns after search.
- **Strength:** single-source, corroborated by a second truncated review of the same product.

## Intent 2 — Identify a part

### FR-09. The vendor's word for the part is not the user's word
- **Complaint in users' terms:** Caterpillar SIS, on practitioner forums across years: "Cat likes to call parts their own names. It's not a thermostat it's a water temperature regulator. It's not a dipstick it's a gauge." "SIS sucks for keyword search a lot of time." Search returns root-word noise ("condition, conditioning, conditioned, monitor, monitors, monitored") with no exact-phrase quoting. A technician group on SIS 2.0: "It can't be this hard to navigate"; "Took me an hour to find a hydraulic hose." TecDoc-based stores show the data form of the same failure: the customer searches the everyday term, the catalogue holds the technical name, the result is an empty page; OEM codes do not bridge to aftermarket article codes; missing vehicle-to-article linkage hides parts that fit.
- **Consequence:** TecAlliance's own help documentation lists "Some vehicles can't be searched?" as its first FAQ. Integration analyses state the commercial outcome plainly: a zero-result customer rarely retries; they call a shop or switch to a marketplace.
- **Solved by:** Partially. Snap-on EPC 5's synonym search (FR-01) is the OEM-side answer; Caterpillar's own answer is serial-number filtering on Parts.cat.com ("filter by your machine's serial number to search only by parts that will fit"). No SIS search fix is evidenced in the forum record.
- **Strength:** strong within forum evidence (multiple threads, years apart, same terms); thin by store-rating standards, since dealer-only tools carry no public ratings.

### FR-10. The saved barcode will not rescan
- **Complaint in users' terms:** inFlow's changelog cluster (November 2026): the 14-digit barcode saved whole so rescanning missed the product; packaging barcodes already saved on the product not recognised by the mobile app; smarter product search "missed partial SKUs and names, and barcodes with different leading zeros." Sortly, G2: "Scanning serial bar codes [does] not translate well."
- **Solved by:** inFlow normalises on save (FR-02). Odoo 18 Barcode answers the unknown-barcode dead end differently: create the product from the scan through a barcode lookup database, so an unrecognised code becomes a record instead of a failure.
- **Strength:** strong (two vendors' changelogs addressing the same class).

### FR-11. Coverage and VIN recognition failure: the job cannot start
- **Complaint in users' terms:** PartsLink24's own social channels, unanswered in the captured record: "why can i still not get parts from renault group?"; "Why will neither recognise a chassis number when you try to look something up"; "Why is there no Mercedes benz catalogue for Indian market?"
- **Consequence:** Coverage is brand- and market-gated, so the failure is total for an uncovered brand: the user cannot begin the lookup at all.
- **Solved by:** PartsLink24's redesigned brand catalogues rollout (Opel/Vauxhall added, June 2026) and quick brand-switching; third-party alternatives compete explicitly on free VIN lookup without a per-seat subscription (a vendor-comparison source, treated commercially).
- **Strength:** thin (few comments, but on the vendor's own channel).

### FR-12. The part is modelled as a location, not as itself
- **Complaint in users' terms:** Fiix, detailed Capterra admin review: inventory is tied "to the storehouse location instead of the item SKU. So you can't remove the item from a location once added if it has any history. Also the Inventory and the Equipment Assets share the same table which causes several other issues."
- **Consequence:** A data-model error becomes permanent once history accrues; there is no user-level correction path.
- **Solved by:** The contrast model in MaintainX's Parts Inventory (release notes, January 2020, still the current model): a part is its own record, barcode-paired, assignable to one or more assets, with usage history per part. Part identity stands separate from location and asset.
- **Strength:** single-source (one detailed, specific admin account).

### FR-13. The part in hand is a dead end: no charge to the open job, and the scan crashes
- **Complaint in users' terms:** Fiix, SoftwareAdvice: "Mobile App does not work well, frequently crashes when scanning barcodes. When viewing a part you should have the option to charge to WO from the part screen." GetApp: "sometimes the barcode or QR code did not work properly when scanned by Fiix mobile app."
- **Consequence:** The natural field flow (scan the part in hand, charge it to the job open) is broken in both directions.
- **Solved by:** MaintainX's model: parts are added to or removed from a work order at creation or by edit, quantity used auto-deducts from that part's inventory and totals into work-order cost. Fiix v1.62.0 fixed one scanning bug (parts QR on iPadOS loading the wrong record).
- **Strength:** single-source for the charge-from-part wording; scanning failures multi-source.

### FR-14. The detail view omits the fields the field task needs
- **Complaint in users' terms:** Fiix, Google Play (3.0 in that crawl, 285 reviews): "Only good for finding parts locations. Can't pull up closed work orders, even from just the night before, unless they're assigned to you. Unable to look up necessary information/past repairs while on a job which should be the entire purpose of this app." "You can not see images on parts and you can not add images to parts." MaintainX's own community: parts used "are not surfaced in the work order history list. You would need to click into each work order." UpKeep review: the vendor "removed a feature that allows mobile users to see work history on a scanned asset, crucial to our team."
- **Consequence:** The identification and history task cannot complete in the app; the technician returns to a computer or clicks through every work order.
- **Solved by:** MaintainX staff's workaround (filter Parts Inventory by asset, open the part's History tab) and its Enterprise Custom Report Builder for parts-by-asset reporting. No Fiix or UpKeep fix in the sources.
- **Strength:** single-source per product, three convergent products.

### FR-15. Containers hide their own contents
- **Complaint in users' terms:** Minecraft's official feedback site, top-voted: bundles "feel like their implementation was never finished. You can actually [not] see every item that's in the bundle, it arbitrarily cuts off after only a few rows," and seeing the rest requires unloading half the bundle into empty slots, "extremely annoying"; a parallel post calls reading shulker box contents "tedious" and asks for the same hover-contents treatment.
- **Consequence:** Bundles are widely ignored as a feature; the Shulker Box Tooltip mod (contents on hover) is a standard install.
- **Solved by:** Mods only. No vanilla fix shipped in the sources sampled; the item stands open on the vendor's own feedback channel.
- **Strength:** strong for the complaint (first-party channel), thin for any vendor response (there is none).

## Intent 3 — Count or reconcile

### FR-16. Fast scanning corrupts quantities and splits lines
- **Complaint in users' terms:** inFlow's changelog cluster, November to December 2026 and July to September 2026: "quantities scanned quickly with Smart Scanner 3 sometimes saved as 1"; "scanning the same product several times sometimes created separate pick lines"; "partially receiving a purchase order line on mobile showed an error and lost your progress"; "partial picks were always rejected"; "sublocation reset to 'No sublocation' after scanning to pick."
- **Consequence:** Lost receiving progress at the dock; the work is redone.
- **Solved by:** inFlow's own fixes, versioned: 2026.723 (29 July 2026, partial picks), 2026.1210/1211 (December 2026, scanner quantity, duplicate lines, partial-receive progress loss).
- **Strength:** single-source, but the source is the vendor's own changelog: an admission against interest, unusually specific.

### FR-17. Scanning degrades with volume, mid-count
- **Complaint in users' terms:** SAP Work Manager, Google Play (10 readers found the review helpful): "If u scan barcodes continuously, the app becomes slow after 50 or 60 scans, apart from this there are lot of other issues." Odoo, App Store: "While scanning a Product Barcode for Inventory Adjustments, the barcode does not scan anything via stock_barcode module." Odoo, G2: the barcode app "does not support QR type barcodes. The barcodes are of type CODE 39."
- **Consequence:** Cycle counts and inventory adjustments are exactly the high-volume scanning job; degradation lands at about fifty scans, in the middle of one.
- **Solved by:** No fix evidenced for either product's app. MaintainX and Limble reviews praise QR scanning reliability as a headline pro, with no degradation pattern in their cons at comparable mention counts.
- **Strength:** strong for SAP (rated review with helpful votes); single-source for the Odoo non-scan report.

### FR-18. Counts that can see the expected number, overwrite each other, and cannot be undone
- **Complaint in users' terms:** The evidence is vendor help documentation admitting the failure modes. WAIO: emptying the box "keeps the saved number" (the counter must type 0); two staff counting the same product: "numbers don't add up. The last number saved replaces the one before it," a silent overwrite. SureStock: a count "accidentally started and finished on the wrong truck, you can't undo it yourself. Contact Support"; no field exists to record an adjustment reason during the count. Odoo's pre-fix state: operators could see expected quantities while counting, biasing the count.
- **Consequence:** A wrong-location count corrupts two locations at once and needs vendor support to revert.
- **Solved by:** Odoo 18 Barcode: "Hide quantities: it is possible to hide supposed quantity on inventory adjustments" (blind counting), plus hiding reserved lots and serials. The mature pattern in Indition's cycle-count documentation: duplicate-scan suppression, unmatched scans captured and matched later, Undo Last Count Entry, and uncounted never treated as zero.
- **Strength:** single-source per item (vendor documents), but the documents are admissions of real support cases.

### FR-19. No reconciliation path for returns, backdated entries, or composite stock
- **Complaint in users' terms:** Zoho, G2: "Zoho Inventory lacks the presence of reconciliation modules. A significant challenge is if the stock returns to the warehouse or some backdated entries take place." An importer on the same surface: buys in case quantities, sells by bottle, and composite tracking does not address it. Odoo, G2: "We sell bundles. We have to check the stock of each product." Katana, G2: unmeasurable materials (thread) force "inflated inventory levels in BOMs."
- **Consequence:** Stock truth requires manual workarounds at exactly the moments (returns, backdates, break-case) where errors compound.
- **Solved by:** No reviewer-verified fix found for the Zoho gap; Zoho reviewers note features "requested and promised" for "three or four years" (Capterra).
- **Strength:** single-source per product, a coherent pattern across three.

### FR-20. Channel sync diverges silently, or lands on the wrong branch
- **Complaint in users' terms:** Cin7, Capterra: Shopify click-and-collect "kept syncing to the wrong branch, issue persists"; an "$80k inventory value difference" that could not be reconciled, with consultant, 3PL, and vendor each blaming the others. Zoho, G2 and Capterra: WooCommerce integration "through a third party, expensive and DOES NOT [work]"; mappings "aren't mapping over as well as they should." Fishbowl, G2: the QuickBooks integration can "wreak havoc in our main system (QB), no support whatsoever when you want to disconnect FB and revert." Cin7's extreme case, Capterra, October 2026: a customer who ceased use 18 months earlier reports the vendor "continues to process B2B orders and collect customer payments through a portal we have repeatedly requested they deactivate."
- **Solved by:** No clean evidenced fix. The working pattern inside the same reviews is same-vendor sync: Zoho Books to Zoho Inventory integration is that product's top praise, while third-party bridges are the failing form.
- **Strength:** strong.

### FR-21. Scattered partial stacks everywhere
- **Complaint in users' terms:** RimWorld Workshop comments on Stack Merger: "I still have loads of small stacks of stuff everywhere"; "Meanwhile i got 10 stacks of eggs, of 1 each"; "Shelves rendered completely useless without insane amounts of micromanaging because they will not merge between shelves."
- **Solved by:** Stack Merger was incorporated into the base game from Beta 19 onward, the mod author's own notice reading "THIS MOD IS PART OF THE GAME FROM B19 ONWARDS." The residual complaint is priority: automatic merging is the lowest-priority hauling work, so partial stacks persist in large colonies.
- **Strength:** strong.

## Intent 4 — Transfer custody

### FR-22. Moving one item requires module-hopping and holding a number in your head
- **Complaint in users' terms:** Fishbowl, G2 (a long 0.5/5 review): "You have to bounce all over the place to get anything done. You can't click on a part to view, edit and move inventory. You must go to another module to update quantities or move. In the mobile app you can't decide to 'move all' inventory. You have to go to one module to see how much of the product you have, remember that number then go to another module to move [it]." A second review: "Too much clicking between modules. Would be nice to see everything on one page." EZO, G2: "Too many tabs to click, it's a little hustle."
- **Consequence:** Transferring stock, a daily warehouse act, requires carrying a quantity in working memory between screens: error-prone by design.
- **Solved by:** inFlow, 30 September 2026: "Start a stock transfer straight from a product: tap Actions, then Transfer stock." Odoo Barcode: scan-to-open transfers, with movements inside the scanning flow.
- **Strength:** strong for Fishbowl (detailed verbatim), supporting for EZO.

### FR-23. Moving or restocking creates a duplicate instead of incrementing the record
- **Complaint in users' terms:** Sortly, G2 and Capterra: "When moving an item back into inventory it has a tendency to create a new item instead of adding the quantity back to original item"; "no way to see a full list combined showing 3 total, it shows 2" (the same item split across locations); "I haven't found it intuitive to add more of an existing product, especially by barcode, without ending up with duplicates." Inventory Control with Scanner, App Store: the duplicate button "only worked twice," forcing manual re-entry of all information.
- **Solved by:** The positive contrast in the same surfaces: Inventory Scanner Stock Count markets automatic quantity updates for duplicate scans, a repeat scan incrementing the count in session with no per-item adjustment.
- **Strength:** single-source per product, convergent across two products and two surfaces.

### FR-24. The platform duplicates the contractor's own work-order system
- **Complaint in users' terms:** ServiceChannel, G2: "ServiceChannel causes extra steps since I have to fill out my work order and then the ServiceChannel work order separately. It would be better if the software could integrate with company work orders so the information only needs to be entered once." Another provider: "not only does it double my work, they charge me a fee every time I send an invoice when I could email it for free." GPS custody friction rides in the same workflow: check-in failures "can hurt your score"; "the system can penalize vendors for tech issues, not performance."
- **Consequence:** Custody transfer between client and contractor is where the friction concentrates, and the two sides rate different products: the paying buyer rates 4.4; the party doing the double entry rates 0 to 2.5.
- **Solved by:** No integration fix found in the evidence. This is the clearest unsolved item in the CMMS set.
- **Strength:** strong.

### FR-25. Platform death: the compliant customer migrates twice
- **Complaint in users' terms:** QuickBooks Community, first-party: "My company lost a ton of functionality when QBC sunset, and it's software we still miss to this day"; a sales representative "kept telling us for months that it was returning. Since then, silence." The timeline from Intuit's own posts: TradeGecko acquired August 2020, rebranded QuickBooks Commerce, retired 10 June 2022; QuickBooks Commerce itself discontinued 31 August 2023. Customers who followed the vendor's migration path migrated twice in 14 months. Intuit's discontinuation guidance notes export links "expire after a week of generating the export."
- **Consequence:** The unplanned migration cost named in post-mortems: export, de-duplicate SKUs, rebuild bundles, recount stock, run two systems in parallel, paid twice by the customers who complied.
- **Solved by:** No vendor remedy. Refugees scattered to Cin7, Fishbowl, Unleashed, spreadsheets, or self-built software; no successor absorbed the workflow intact.
- **Strength:** strong on dates and facts (Intuit's own posts); single-source on refugee sentiment.

### FR-26. One item per trip, no quick-store: the inventory tax on every action
- **Complaint in users' terms:** RimWorld's Pick Up and Haul mod page, in players' terms: "Hauling in vanilla means one item per trip. This mod fixed that." The mod carries 1.78 million subscribers. Valheim, Steam Discussions: "That this is unplayable without simple QoL mods. Crafting from chest and the inventory mod for armor slots. You are constantly fighting those systems, no inventory space on exploration runs and running back and forth to grab items from chest to craft is a deal breaker." A second thread, years later: "After YEARS of early access STILL NO inventory sorting when you loot your gravestone. NO QUICK STORING to nearby chests or FROM CHESTS for crafting without mods."
- **Solved by:** Terraria is the genre's early template: 1.0.6 (2011) added Loot All, Deposit All, and Quick Stack at any chest; 1.3.0.1 (2015) extended Quick Stack to all nearby chests and added favouriting so bulk deposit cannot eat keepers. Path of Exile, Patch 3.12.4d, 4 November 2020: Stash Tab Affinities, so a control-click sends an item straight to its designated tab regardless of which tab is open. RimWorld never shipped its fix (the friction is still mod-carried); Valheim's only vanilla step in the sampled record is automatic stacking on pickup (Patch 0.219.13, October 2024), with craft-from-chests and quick-store still mod-only.
- **Strength:** strong. Where the fix is a mod, the mod's adoption is the friction measurement.

## Intent 5 — Document or submit a request

### FR-27. The app freezes on opening or closing the work order
- **Complaint in users' terms:** Fiix, App Store: "When I click on a work order the app freezes and I have to close the app and open again. I'll be lucky if I can get one work order done without the app freezing. Also I can't even see what I'm typing when writing on my notes." G2 cons summary: "software instability, including freezes, crashes, and unexpected resets" (9 mentions); "loading and navigation sluggish, particularly with large lists" (11).
- **Consequence:** A Capterra planner on 60 seats (3.0/5, March 2026): "We are actually leaving Fiix and going to Emaint. My team is not happy with Fiix."
- **Solved by:** Fiix's App Store version notes show narrow incremental fixes (v1.62.0, 30 November: a parts QR bug on iPadOS, a new time tracker); no freeze fix is claimed in the notes found.
- **Strength:** strong.

### FR-28. Photo upload is slow, single-file, failing, and takes the typed work with it
- **Complaint in users' terms:** UpKeep, repeated across Capterra, GetApp, and SoftwareAdvice: "using the application to upload documents and photos most cases takes a lot of time and this affects day to day activities"; "Photographs added to reports often fail and can take up to a minute to upload"; "Multiple photographs are unable to be uploaded simultaneously from a gallery"; "I have had issues when uploading images caused the software to crash and I lose all the information I just typed into a WO." A solar-farm user: "only being able to upload 1 photo at a time makes the process drawn out as you have to keep going back to the report." Limble, G2: "cumbersome file attachments, transferring photos" (8 mentions). Fracttal, App Store: "Images not loading in work orders (offline)."
- **Consequence:** Photo evidence is the field record; the failure mode is re-typing the whole work order, not re-uploading a picture.
- **Solved by:** No UpKeep fix or version found. MaintainX and Limble reviews consistently praise photo attachment on the work order in the field as a reason for their 4.8 ratings: the differentiator is per-step photo capture inside the procedure, not a gallery upload after the fact.
- **Strength:** strong (the UpKeep pattern repeats across three review platforms).

### FR-29. Notes and instructions do not travel with the work
- **Complaint in users' terms:** Fishbowl, G2: "Notes from parts made on an SO don't transfer to a pick slip and likewise notes on a PO don't transfer to receiving, meaning the warehouse cannot see if a salesperson put notes on any line items without having to check the SO or PO." "If you edit a part's details it doesn't update the part on the SO or PO." inFlow, Capterra: stock adjustments missing "who did them, makes following up a pain." Cin7, Capterra: error messages "when navigating between functions, I often had to log out and back in, up to 5 minutes to clear."
- **Consequence:** The warehouse works blind to the instructions attached to its own work; the audit trail has gaps on adjustments.
- **Solved by:** Partially, and paywalled: EZO's Enterprise Item Trail audit log records each edit with old value and user, while reviewers on lower tiers report "There is not Auditing function for change tracking" (G2, June 2025).
- **Strength:** single-source per product; the pattern stands across three products.

### FR-30. Reporting and export require spreadsheet archaeology
- **Complaint in users' terms:** inFlow, Capterra: "Some reports lack the complete information I need, requiring me to compile multiple reports into a single Excel file." Katana, G2 (3.5/5): "Reporting is the weakest area. Anything more specific means exporting to a spreadsheet or pulling data via the API." Zoho, G2: "Customized reports are difficult to produce." Asset Panda: reports "delivered by email rather than downloaded directly," with "no straightforward bulk data export." Odoo, G2: "Export is not user friendly I have to do many manual things after exporting to CSV." In the high-rated CMMS pair the same complaint is the top residual: Limble's "reporting system is weak" (G2, 22 to 25 mentions) and MaintainX's most frequent complaint, with mature users in both exporting to Power BI.
- **Consequence:** Recurring manual labour at month-end and audit; the system of record exports its own job to Excel.
- **Solved by:** No standout evidenced fix anywhere in the set. This is the most unsolved friction class in the software evidence. Katana's vendor response points to the API and paid add-ons, which moves reporting depth into add-on pricing rather than curing it.
- **Strength:** strong (six-plus products, independent reviews, same complaint).

### FR-31. Work-order creation mis-parses input and duplicates details
- **Complaint in users' terms:** UpKeep, G2: "recurring glitches, login problems, and errors in how work-order details are entered or duplicated" (9 mentions); "With voice commands, when you create a work order and provide the time, date, and categories, it adds them to the work order description instead of [the fields]." Fracttal, G2: "job requests are not displayed immediately and sometimes they arrive duplicated"; "Sometimes the system collapses."
- **Consequence:** Structured data lands in free text, so scheduling and reporting downstream silently lose it.
- **Solved by:** MaintainX's current answer is structured drafting with review: MaintainX Assist (Beta, November 2026) drafts a work order from chat, "asks follow-up questions, fills in the fields it can set, and shows a card you can reject, review, or approve." Parse-then-confirm, not parse-then-commit.
- **Strength:** single-source per product.

### FR-32. One asset per work order forces duplicate orders for multi-asset jobs
- **Complaint in users' terms:** MaintainX, via G2 reviews: "you cannot attach more than one asset to a single work order, which creates manual workarounds for multi-asset jobs."
- **Consequence:** Workaround duplication on the category leader. This is a depth limit, not a reliability failure, and it is recorded as such.
- **Solved by:** MaintainX, "What's New," May 2026: Sub-Work Orders and Multi-Asset Work Orders, "Create Sub-Work Orders for multiple assets, the same asset, or no asset at all," plus bulk editing and Multi-Asset Automations (Premium and above). Specific, dated, citable.
- **Strength:** strong (complaint plus dated vendor fix).

### FR-33. The approval chain stalls, and the approver is never told
- **Complaint in users' terms:** ServiceChannel: "the approval process after work order completion can be quite lengthy, causing delays in invoicing"; contractors "have to rely on client/GC to close tickets." Fracttal One, App Store (translated): when a resource is requested, "the people in charge of authorising those requests have no notifications of those requests," so approvers must be chased manually. Limble, SoftwareAdvice: "Notifications are lacking, you can only have email notification, having technicians always checking emails can cause delays. A text message would be better." UpKeep: the system "doesn't automatically email notify requester of the current status," and requesters "constantly asked 'What's happening'."
- **Consequence:** Requests stall invisibly; status-chasing labour moves back to phone calls, the thing the system was bought to remove. For contractors the stall is a cash-flow event.
- **Solved by:** Limble's current work-request forms (help centre, December 2026) send requester emails on receipt, comment, and completion, and on approve/decline where request approval is enabled. ServiceChannel's Action Hub (2026) flags stalled work orders and billing discrepancies by exception rather than shortening the chain.
- **Strength:** single-source per product; the pattern across three products is strong.

### FR-34. A picky document submission cascades into a payment block
- **Complaint in users' terms:** ServiceChannel/Fixxbook, G2: "It constantly sends you emails. It makes you update your insurance. When you try to update your insurance, it's incredibly picky with HOW you submit it. It constantly rejects your insurance then it tells you that your invoicing is disabled. It charges MY COMPANY to submit invoices. Horrible. I would NEVER recommend Fixxbook." A second review: "the insurance / document submission is a bit difficult to use."
- **Consequence:** A document-format rejection becomes a financial hard stop.
- **Solved by:** None found.
- **Strength:** single-source (one detailed review, one corroborating mention).

## Intent 6 — Learn the system the first time

### FR-35. Steep curve and cryptic terminology at the field tier
- **Complaint in users' terms:** EZO's G2 con counts are the quantified form: learning curve steep (17 mentions), navigation difficult without training (16), poor interface design (14). A Capterra 3-star review: "Early 90's style interface, combined with cryptic & confusing terminology, processes & workflow." eMaint, G2: navigation and workflows "unintuitive, and locating assets can be difficult" (17 mentions); "I wish eMaint were a little more user-friendly for new guys"; custom expressions "require some background in coding or logic." Fiix, G2: "steep learning curve" (18 mentions). GoCodes' rollout "consumed a lot of my time," with training resources "only directed me to YouTube videos that are more suitable for admin use rather than field use."
- **Consequence:** Adoption failure lands at the field tier: the people who scan are trained last and least.
- **Solved by:** The counter-evidence is consistent across the high-rated products: UpKeep technicians "working in the app within hours rather than weeks," ease of use its top praise across 1,115 G2 reviews; Sortly's visual, photo-first onboarding praised for "almost zero training time"; MaintainX and Limble reviewers cite learning in days and completing work orders with "little or no training." The evidenced entry pattern is scan-to-asset: the scan opens the asset's history, open work, and procedures, instead of menu navigation.
- **Strength:** strong.

### FR-36. Setup is the hidden project, and early configuration choices are irreversible
- **Complaint in users' terms:** UpKeep's first-ranked G2 con (10 mentions): "entering all of our assets, locations, and inventory takes a lot of time," from a first-ever work-order programme. eMaint, G2: "bulk uploads cumbersome, records difficult to validate, and naming conventions hard to enforce" (7 mentions). Cin7, Capterra: an eight-week implementation by a ten-person organisation; "Main Branch couldn't be removed, we would need to re-import our entire inventory." Odoo: setup decisions are "hard to undo: valuation method, units and tracking should be settled before the first receipt." Fiix, GetApp: a user "unable to receive much help" uploading inventory without paying "thousands for set-up."
- **Consequence:** Time-to-first-work-order stretches into a project; irreversible early choices (branch structure, valuation method) punish novices permanently.
- **Solved by:** The counter-model is vendors competing to absorb setup labour rather than improve import tooling alone: Limble's implementation ease is its third-ranked G2 pro (73 mentions) with go-live "two to four weeks"; EZO's item types come pre-set (assets, stock, consumables) with a guided implementation, rated quicker to start precisely because the structure is not blank canvas; Snipe-IT's asset models group specifications so a new unit needs "only its serial number and tag."
- **Strength:** strong.

### FR-37. The interface itself is the barrier: ASCII and keyboard only
- **Complaint in users' terms:** Dwarf Fortress Classic locked its depth behind "text-based ASCII graphics, arcane keyboard controls, and an inscrutable maze of fan-created mods and tilesets"; a user reports the classic interface made them "rage quit out of frustration." Steam-release reviews still carry the theme: a review-pattern analysis of 1,995 Steam reviews counts 312 UI mentions, "nested menus for routine tasks, no bulk-cancel, confusing squad/equipment assignment," and negative reviews at 2 to 10 hours cite UI in 28%. PC Gamer on the new UI: "feels scattered. More things are clickable and accessible, but without any real logic regarding where they're placed."
- **Consequence:** Inverted against the usual pattern: the Steam edition's quality-of-life work was the product, and it worked. The edition stands at 95% positive on Steam.
- **Solved by:** Dwarf Fortress Steam edition, v50, 6 December 2022: tile graphics replacing ASCII, native mouse support (click to designate and inspect, paint designations, click a tile for a tabbed inventory of everything on it with quick action buttons), in-game settings menus instead of editing game files, built-in tutorials. Iterative follow-ups continue: 51.07 (March 2025) added "use last material" so placing constructions stops requiring repeated menu trips; 53.18 (December 2026) added sorting passes and recent-first announcements.
- **Strength:** strong for the control and graphics change; single-source for the 312-mention figure.

### FR-38. The tutorial is a wall of text bubbles
- **Complaint in users' terms:** Cities: Skylines II's tutorial is delivered as click-through word-bubble tours; a misclick opened "a twelve-slide sequence of explanatory text." The same reviews name "lack of informational panels that tend to obscure what is happening in your city," and placement overlays that made "everything else disappear, I had to constantly flip back and forth between visualization modes."
- **Consequence:** Carried inside the launch verdict detailed at FR-43: 48% positive of 11,336 reviews at launch, Mixed.
- **Solved by:** No tutorial fix evidenced. The mature predecessor is itself the contrast: information panels and a decade of community knowledge.
- **Strength:** strong for the reception figures; single-source for the tutorial wording.

## Intent 7 — Recover from a mistake

### FR-39. No override and no undo when the custody state is wrong
- **Complaint in users' terms:** EZO's first-ranked G2 con by mentions (18): "you can't override previous actions when trying to check out a device that has already been checked out. Sometimes we forget to check a device back in and we are unable to check it back out"; "If an asset is booked out, and someone forgot to book it back in, there isn't a way to request a forced book in if you have the asset." Sortly, Capterra: "There is no undo bottom option. Specially with so many products and infomation to add into the software, if you get confuse a erase the wrong one, there is no going back. That is a mayor problem." The same product's QR labels "are deleted when the quantity reaches zero; these must be recreated and reprinted each time." Odoo, G2: "Being not able to correct a stock movement that already done." Fishbowl, G2: "If you want to change something as simple as a unit of measure, you can't. And then you can't delete the part if you want to."
- **Consequence:** One forgotten check-in bricks the next legitimate checkout. Custody data diverges from physical reality, which is the exact failure an asset system exists to prevent.
- **Solved by:** Sortly's current help documentation describes the machinery its reviews demanded: an Undo toast on quantity change and item move, undo from Activity History up to 7 days later with an undo reason, and a Trash that never permanently deletes. The placement caveat rides with it: restore from Trash is web-app only, not mobile, itself a gap for a field-used app. The counting tools show the same pattern at count level: recount with reason, Undo Last Count Entry (FR-18).
- **Strength:** strong (mention counts plus multiple verbatim reviews across products).

### FR-40. A closed record cannot be reopened, and its dates cannot be corrected
- **Complaint in users' terms:** Limble, via G2: "completed work orders cannot be reopened, status stages are limited." MaintainX, G2, repeated verbatim across reviews: "Not able to change the close date on a Work Order Ticket." Fracttal, G2: "limited request tracking and difficulty revising work orders after they are closed" (6 mentions).
- **Consequence:** A premature or wrong close is permanent; the history is falsified, or the job is re-created and its record split.
- **Solved by:** Fiix, 26 March 2024 (vendor help centre): Work Order Completion Controls, state-based access defining which user groups can close and reopen work orders; closed orders become read-only and must be reopened to be edited, enforced on web and mobile. Limble's current permissions library similarly gates "Editing completed tasks" (permission #48, manager default, edits logged as a comment): the reopen exists but is permission-hidden, which explains reviews reporting it missing.
- **Strength:** strong.

### FR-41. A completed stock movement cannot be corrected; the correction destroys the trail
- **Complaint in users' terms:** Odoo, G2: "you cannot reverse or redo the process of adjustment. Also, you cannot manage the valuation for the return product." NetSuite mobile, App Store: "In the app you can change any fields you like on an item record, but good luck saving it! There's no save button anywhere"; "the app won't let me edit anything so I have to delete the entry and start over to fix one thing."
- **Consequence:** Correction means delete-and-recreate, so the audit trail the system exists to provide is destroyed by the correction itself.
- **Solved by:** No vendor fix found for either. The documented correction pattern in the set is Fiix's permission-gated reopen (FR-40): correct a closed record without deleting it.
- **Strength:** single-source per product, mutually corroborating.

### FR-42. The form loses entered work on back, refresh, or an ordinary keypress
- **Complaint in users' terms:** Maxpanda: "pressing the backspace button undoes/reset all the information added to the work order, taking me back to the main screen"; a selection "reverts back to the previous screen, and I have to click to return and save additional data." MyLA 3-1-1, App Store: zooming the map returns the user to step 1, "all the data inputted is completely lost and you need to input all again."
- **Consequence:** Full re-entry of a work order or service request.
- **Solved by:** No fix in the sources. The standing prescription from the error-flow research: preserve entered input across errors and navigation so the user edits rather than retypes.
- **Strength:** single-source per product.

### FR-43. Vendor updates break learned workflows, with no rollback
- **Complaint in users' terms:** UpKeep, Google Play, 2026, repeated: "every update breaks the app. It is often completely unusable"; "gets worse every single time they update it, run as fast as they can away" (August 2026); "Forced to use this app, or I never would." UpKeep, G2 (0.0/5): "They make large UI changes without warning, their seats are more expensive while having less features compared to other top CMMS softwares." A 1.5/5 reviewer: "They are constantly updating things (every Friday) and they apparently don't sandbox these very well because every Friday something new breaks," claiming technician frustration and lost billing, and stating intent to leave. ERPNext, G2: "customized systems becoming unstable after upgrades." GoCodes, Google Play: an update removed individual check-in/out, leaving "only mass check-in/out allowed after update."
- **Consequence:** Forced-use crews (technicians do not choose the tool) absorb breakage with no rollback path.
- **Solved by:** No vendor rollback mechanism evidenced anywhere in the set. Two mitigation patterns stand: inFlow's high-frequency small-fix cadence (near-weekly App Store versions, FR-16), and Limble's 2026 desktop rebuild keeping legacy access in parallel while features migrate.
- **Strength:** strong for UpKeep (multiple dated 2026 store reviews), single-source for the GoCodes and inFlow items.

### FR-44. A placed blueprint was effectively permanent
- **Complaint in users' terms:** Coffee Stain's own patch text: "Before Update 8 Blueprints were very tedious to dismantle after being placed," one block at a time. Misplaced blueprints were a stated reason players avoided experimenting with them.
- **Solved by:** Satisfactory Update 8, Patch 0.8.0.0, 13 June 2023: Blueprint Dismantle Mode dismantles a whole blueprint at once; a Dismantle Filter removes only one building type; hologram lock and arrow-key nudging before committing a placement. Stardew Valley carries the container form: Update 1.6 (March 2024) lets a filled chest be moved by hitting it with a heavy tool, contents intact, and the Big Chest (70 slots against 36) upgrades an existing chest in place.
- **Strength:** strong.

## Intent 8 — Work under field conditions

### FR-45. Offline work is silently discarded, and the daily logout takes an hour of entries with it
- **Complaint in users' terms:** Fiix's own documentation, quoted back in reviews: "If you log out of the app before it is able to sync, any changes you made while offline will be lost." App Store: "You now have to login every day as it logs you out daily. Sometimes it will allow you to work as though you're logged in, only to find an hour later that all the work you've done was for nothing as it requests you to login and doesn't save what you've already done." "Why do my technicians have to log into the app daily, sometimes multiple times a day?"
- **Consequence:** Named in review syntheses as the most common complaint about Fiix mobile, and a stated switching reason. The mobile ratings stand at 2.8 (App Store) and 3.2 (Google Play) against 4.5 to 4.6 for the desktop product.
- **Solved by:** Design contrast, not a Fiix fix: offline-first apps write to a local device database first and background-sync (MaintainX and Limble, where offline reliability is review praise, not a con). SAP marketed its successor to Work Manager explicitly on SSO and synchronisation performance, naming session and sync as a reason to replace the predecessor.
- **Strength:** strong.

### FR-46. Scanning requires the internet, or offline is capped and gated
- **Complaint in users' terms:** GoCodes, G2 (2.5/5): "Great Asset Visibility, but Constant Connection Issues. The connection issues happens every time"; the product is internet-required by design. UpKeep, SoftwareAdvice: "Aside from always requiring an internet connection"; cons summaries record "little to no 'offline' mode." The documented cap makes it concrete: UpKeep's Professional plan caches only 5 work orders offline, with offline Professional-and-above and API Enterprise-only. Asset Panda, Capterra: "lack of offline mode in mobile app." An UpKeep solar-farm reviewer: the app "needs to have either 3G, 4G or WiFi. Most solar farms [are] in the middle of nowhere meaning I need to take photos and write my reports after I have done my job and returned to an area with WiFi," asking for "a method of inputting all data offline and then being able to upload it all when in an area of good data signal." Fracttal: the app "should not allow two jobs started at the same time, it would be essential that the app automatically pause the previous job when starting a new one."
- **Consequence:** Work is recorded from memory after the fact; the system becomes a transcription tool, with the data-quality loss the reviewers describe.
- **Solved by:** Limble's offline (Premium and above) completes open and in-progress tasks offline including file attachment, time, notes, and pictures, but cannot start a task that is not already open, and excludes signature, request-approval, and verify-location instructions: even the leader's offline is partial, and its boundary is at least documented. Asset Panda and EZO advertise offline phone scanning with later sync, EZO's offline app again at the top tier.
- **Strength:** strong for the complaint; mixed for the fixes.

### FR-47. Logged out, locked out, broken by the update: the crew cannot get in
- **Complaint in users' terms:** GoCodes, Google Play: "App updated now me and other employees can't get into app needs to be fixed asap we scan all day long!"; "Cant login in for android version. I am however able to login the web portal and the IOS version." Asset Panda, Capterra: "The mobile app logs out too regularly and is lacking in stability." inFlow, Google Play (3.6): "'invalid_grant', won't proceed"; "I have never gotten this to work right after 2 months. Just plain garbage!!" SAP Work Manager: a user "forced to use a second phone" because the Android client errored ("SSL Hostname Invalid") while iOS worked.
- **Consequence:** Crew-wide lockout during scanning work. The store rating is where field users vote (FR preamble, finding 1).
- **Solved by:** inFlow, December 2026: QR-code login from the web app's user menu ("Log in on mobile"), removing password friction on shared devices. No evidenced fix for the GoCodes Android login or the UpKeep update regressions.
- **Strength:** strong.

### FR-48. The scan fails in the dark, on a damaged tag, and the photo evidence is lost
- **Complaint in users' terms:** Sortly, Capterra: "scanning ability in the dark can be troublesome and needs to reset the torch element of the app sometimes"; "using a barcode scanner on the computer is very very limited"; "not all bar codes scan, I can't generate an order I can use with item numbers." GoCodes: QR "requires a direct line-of-sight and can fail if tags become dirty, damaged, or obscured"; "camera function needs significant improvement. The pictures are highly pixelated, and the auto crop function doesn't work well, requiring multiple attempts"; duplicate stickers received "that we already have in our system, frustrating, especially when we're in a rush"; GPS from a scan "a bit off, map will say that we scanned it at an office down the block." Sortly, Google Play: "pictures still disappear." Walmart's Spark driver app, community thread with 19 confirming comments: the in-app scanner works for 2 to 3 items then the screen goes black, "forced to manually enter barcodes approximately 95 percent of the time. Adds about 10 minutes to my shop."
- **Consequence:** Tag failure makes the asset invisible; photo loss makes a visual-inventory product lose its core value; fallback is manual entry at field speed.
- **Solved by:** GoCodes' own positioning is rugged QR tags. Snipe-IT v8.8.1 (October 2026) added a label editor and v8.8.0 (September 2026) an official mobile app in beta for scan-during-audit: label quality treated as a product surface. Odoo 18/20 added RFID support for receipts and counts, bypassing line-of-sight entirely for tagged stock.
- **Strength:** strong for GoCodes (multiple independent reviews); single-source for the Sortly photo loss (an older review, vendor acknowledged).

### FR-49. Notification overload degrades the assignment channel itself
- **Complaint in users' terms:** UpKeep, GetApp and Capterra: "whenever you use the mobile app it sends notification for every little entry to all users on your system. It sends like 4-8 notifications that the particular work order is being edited. This makes your phone or pad go off repeatedly. I would love to see the notifications only come up when a new work order comes in, when someone puts it in progress, puts it on hold and completes it." Limble, SoftwareAdvice: "Daily I will receive 2-3 notifications within a 1 to 2 min time span and it can be a bit much when working on something else." ServiceChannel, G2 (2.5/5): "it constantly sends me notifications saying I've left the job site, even when I'm still there."
- **Consequence:** Users cannot mute: the notifications carry assignments. Overload therefore degrades the assignment channel itself, not just attention.
- **Solved by:** Partial and citable: Limble v3.2.1 (26 November 2024) added customisable notification badges, and its help centre documents per-type email and push toggles, though configuration is desktop-only, itself a residual friction. MaintainX's structural answer, evidenced in reviews, is chat threaded on the work order instead of broadcast alerts.
- **Strength:** strong.

### FR-50. Slow screens compound across an audit
- **Complaint in users' terms:** inFlow's changelog: "opening an order from Pick Sales Orders on mobile took about 10 seconds to show the pick list"; the mobile sales order showed "'Can't reach the server' on slower connections." Asset Panda, Capterra synthesis: "1-2 seconds of delay between every query, save, and click"; "slow when scrolling, especially when trying to get to an asset in the middle." EZO, Capterra: "Sometimes there is a lagg in screens which makes it frustrating."
- **Consequence:** Quantified by the Asset Panda synthesis: across a 500-asset audit, 1 to 2 seconds per tap "is hours."
- **Solved by:** inFlow fixed the 10-second pick list in its December 2026 release. No equivalent named fix found for Asset Panda or EZO lag.
- **Strength:** strong for inFlow (vendor-admitted); single-source per product for the lag quotes.

## Intent 9 — Manage at scale (including build and place, in games)

### FR-51. Launch performance collapse: the sequel its own predecessor outplays
- **Complaint in users' terms:** Cities: Skylines II: RTX 3080s "struggled to hit 60fps at 1080p on medium"; "cities with populations above 50,000 became slideshow experiences"; the game rendered citizens' teeth and full-detail buildings at city-wide zoom, with no working level-of-detail or culling. Paradox and Colossal Order admitted before launch (16 October 2023): "we have not achieved the benchmark we targeted." Cargo and mail were "totally broken on release."
- **Consequence:** Steam fell to Mixed: 48% positive of 11,336 reviews at launch; long-run 56 to 58% positive of roughly 92,000 to 96,000 reviews. All-time peak 104,697 concurrent (24 October 2023); by 28 February 2024 the original game had more than double the sequel's players (10,995 against 5,307 concurrent). The original stands at 92% positive, Very Positive, on roughly 291,000 reviews. Patches recovered recent-30-day reviews to roughly 76 to 81% positive by late 2026, but the all-time aggregate remains Mixed: the launch verdict is permanently baked into the score.
- **Solved by:** Iteratively, never wholly: Patch 1.0.18f1 (14 December 2023) added levels of detail and geometry improvements; 1.1.2f1 (May 2024) added DLSS; the December 2023 patch reworked budget transparency ("changes how money is calculated and shown"); Economy 2.0 followed in June 2024. The winner's differing behaviour is the mature predecessor itself: content depth, mod ecosystem, performance on mid-range hardware.
- **Strength:** strong.

### FR-52. No mod support at launch, in a franchise built on mods
- **Complaint in users' terms:** Colossal Order's own FAQ: "The biggest regret we have is that modding support is not yet available for the game." Players, March 2024: mod support "arriving partially done and in beta, for a 5 month old game that was supposed to be finished on release, not early access, with mod support." There was no Steam Workshop at all; Paradox Mods only. The first game's core quality-of-life tools (Traffic Manager, Move It, custom assets) were unavailable, and players were "flooding back into the first game" (FR-51 counts).
- **Solved by:** 25 March 2024: a modding beta wave (Patch 1.1.0f1) with Map Editor and Code Mods via Paradox Mods. Asset mods did not arrive until December 2025.
- **Strength:** strong.

### FR-53. One blueprint per variant, and no remote configuration
- **Complaint in users' terms:** Factorio's developer blog carries both in the developer's own framing, which is the genre's ceiling product naming its own friction before it became a review theme. Friday Facts #392: a train unloading station blueprint had to be re-made per item, with filtered inserters re-set each time. Friday Facts #380: in 1.1 "you can't remotely open an assembling machine to change the recipe, an inserter to set a filter"; players used "the blueprint trick" as a workaround.
- **Solved by:** Factorio 2.0, 21 October 2024: parametrised blueprints (mark recipes, items, numbers, and train-stop names as parameters, fill them in a placement dialog, dependent parameters auto-derived), a reconfigure tool that rewrites all occurrences of an item or signal in an existing blueprint, remote opening of every entity, ghost-cursor items delivered by construction robots, and opening and configuring ghosts. Post-2.0 patches kept closing find-friction: 2.1.25/2.1.26 (late 2026) added search to the planet drop selector.
- **Strength:** strong (first-party developer record).

### FR-54. Late-game collapse: the save is abandoned at scale
- **Complaint in users' terms:** RimWorld's long-standing player theme of late-game colonies becoming unplayably slow; Ludeon frames 1.6 as targeting "late game colonies that often struggle with performance."
- **Solved by:** RimWorld 1.6 (July 2025, free alongside Odyssey): pathfinding "now fully multithreaded and batched," multithreaded lighting, optimisations to hauling, caravan foraging, and animal-pen calculations. Followed by 1.7 (3 December 2026) on the Waylith engine, "2-4x faster" in the developer's claim, a late-game colony at 2.2x.
- **Strength:** strong for the patch contents; single-source for the multipliers (developer-claimed).

### FR-55. The system state is invisible: pipes as a black box
- **Complaint in users' terms:** Implied by the fix's framing: players could not see flow direction, blockage sites, or what caused pipe damage in Oxygen Not Included's networks.
- **Solved by:** ONI's November 2026 QoL update (19 November 2026): plumbing and ventilation conduit sub-overlays gain animated flow direction and blockage-site visuals; new status items "help identify issues in pipe networks and explain what caused the damage"; a Copy Settings button on suit docks and Copy Blueprints in building side-screens in the same update.
- **Strength:** strong for the patch contents; thin for the complaint side.

### FR-56. A personal inventory unsortable for a decade
- **Complaint in users' terms:** The Sims 4, in EA's own framing: "Do your Sims have a lot of STUFF in their Inventory? We've made life a little easier." For 11 years post-launch there was no sort, no new-item flagging, and spoiled food sat mixed into stacks.
- **Solved by:** Update 1.116.202.1030, 1 July 2025: sort by New (default, badged), Price, Filter, Crafted Quality, and Rarity, extended to fridges and bookcases; spoiled food gets a red background and is auto-grouped into a separate spoiled stack that can be opened and cleared.
- **Strength:** strong.

### FR-57. Missing systems and punitive inventory limits at launch: the redemption benchmark
- **Complaint in users' terms:** No Man's Sky at launch (August 2016): advertised multiplayer missing (two players found each other and "saw nothing"), no base building, no vehicles, repetitive planets, PC bugs; inventory slots were a primary grind gate.
- **Consequence:** The benchmark collapse: Steam fell to "Overwhelmingly Negative" (about 40% positive across 37,801 launch-month reviews in one count, about 12% at the low in one retrospective); concurrent players fell from a peak above 210,000 by 88% within two weeks, and below 1,000 within about seven weeks in the retrospective count. The recovery is dated by the rating itself: Mixed at about two years, Mostly Positive September 2021, Very Positive November 2024 (about 80% of roughly 246,000 reviews), with the 2025 Voyagers update pushing concurrents above 100,000, the highest since 2016.
- **Solved by:** Roughly 40 free updates, no microtransactions: Foundation (November 2016, base building, freighters, Survival and Creative modes), Pathfinder (March 2017, vehicles), Atlas Rises (August 2017, story, portals), NEXT (July 2018, four-player multiplayer, third person; concurrents spiked back to about 97,000), Beyond (August 2019: "Inventory limitations have been relaxed, allowing explorers to carry near-unlimited quantities of mined substances. The inventory UI has been revised and improved"), Living Ship (2020, instant split-stack), Prisms (2021, new-item icons, FR-07).
- **Strength:** strong.

## Intent 10 — Hold the account (billing, tiers, and platform lifecycle)

The brief's intent list did not name this group; the evidence forced it. These frictions are not encountered while doing the work but while keeping the system, and they produce the angriest reviews in the software set.

### FR-58. Repricing after data lock-in
- **Complaint in users' terms:** Sortly, Google Play: cost "going up 357%! Almost $1,100 more per year." Trustpilot, via reviews: "900% price increase in two years! AVOID!"; "$2,750/year and now it's increasing to $5,376"; "tripling annual prices with just 10 days notice." Katana, G2 (0/5): "price changes mid-subscription period without meaningful notice, charged an additional month" on cancellation. GoCodes, G2: "price is now almost double for the same basic usage." Asset Panda leavers cite per-asset pricing, one reporting the tool "very expensive for a small org with 2k+ assets."
- **Consequence:** Explicit churn language: "I'll be looking into alternatives"; "we are cancelling"; a Katana user "left after 6 years" and migrated to a tool at a quarter of the cost. The mechanism is named by the reviewers themselves: the increase lands after the customer's data is fully catalogued in the system, and lock-in is the leverage. Sortly's Trustpilot 2.0 against its Capterra 4.5 is the split in one product.
- **Solved by:** The exit destination is the evidence: Snipe-IT (free self-hosted, the same features on every plan) is where Asset Panda and Sortly leavers say they went, and its pricing model is the stated reason. EZO publishes plan prices where Asset Panda publishes none.
- **Strength:** strong (multiple products, multiple surfaces, one pattern).

### FR-59. The field and audit features are the gated ones
- **Complaint in users' terms:** EZO: API starts on Advanced, the Item Trail audit log is Enterprise-only, the offline app is Enterprise-only; reviewers on lower tiers: "No api access, no integration"; "There is not Auditing function for change tracking." UpKeep: offline Professional and above, API Enterprise-only, PO management Enterprise-only, inventory costing Premium and above; a Capterra reviewer: "Lower tiers have restricted workflows and reporting. We needed the Premium/Professional plan." Odoo: the Barcode scanning app is Enterprise-only; Community users get a barcode field but not the scanner screens pickers carry. MaintainX: parts inventory and purchase orders require Premium; the free plan has "tight work and photo limits" (G2, 22 mentions for features locked behind higher plans). EZOfficeInventory's API report card grades it D: 60 requests per minute, no webhooks, no sandbox.
- **Consequence:** The features that matter in the field and at audit are the ones behind the highest tier, and users discover the gate after rollout.
- **Solved by:** Snipe-IT again: "same features on every plan, free or hosted," a comprehensive API praised on G2, one-click check-in and check-out with signed acceptance. The open entrant's differentiation is precisely not gating.
- **Strength:** strong.

### FR-60. The ERP mobile app is a read-only shadow of the desktop
- **Complaint in users' terms:** NetSuite mobile (2.2 on Google Play, 2.7 on the App Store): "this app is even slower than browser NetSuite if you can believe it"; "almost none of the functionality exists compared to the website"; "reports functions are essentially useless when there is no filter or sorting criteria available"; "I keep getting booted out of the app." Odoo mobile (2.9, App Store): "UI is not good for mobile screen, cannot be fully depend upon"; "after the sign-in screen the app just greys out." Developer responses across multiple years promise performance and design fixes "in future versions."
- **Consequence:** Field staff revert to the laptop and browser ("would rather lug around a laptop"): mobile adoption fails while the desktop contract continues.
- **Solved by:** SAP Service and Asset Manager is the designated replacement for Work Manager (3.1 on Google Play, last updated January 2023): native iOS and Android, full offline, SSO, standard checklists, signatures, and material movements, dynamic forms signed and stored as PDF on the work order. No equivalent replacement found for NetSuite or Odoo mobile.
- **Strength:** strong.

---

# Part 2 — Three dedicated sections

## Section T — Text: labels, error copy, and naming

### TX-01. The generic error that names nothing
- **Pattern:** Baymard's checkout research: 98% of sites do not use error messages targeted at the exact problem; messages state only that input is "invalid," without why or how to fix it. A participant, verbatim: "It doesn't like that phone number. I don't know why that's not working. I'd go to another site at this stage." Users were "unable to resolve the issue, ultimately forcing them to abandon." The payment form is the sharpest case: "There was an error processing your card payment" sent a participant to check their bank balance when the real cause was a minor entry error.
- **Solved form:** Adaptive error messages: 4 to 7 field-specific messages per complex field (card, phone, email), each naming the exact sub-rule that failed, placed next to the field. NN/g's equivalent standard: explicit, human-readable, precise, constructive.
- **Strength:** strong.

### TX-02. Icon-only controls without text labels are not found
- **Pattern:** NN/g's icon usability study: a clock icon for navigation history, "not a single test participant clicked this icon. Obscure icon = wasted feature." Heart and star icons are ambiguous between favourite, save, and like. UserTesting figures cited in the same literature: labelled icons predicted correctly 88% of the time, unlabelled 60%, unlabelled app-unique icons 34%. In Microsoft's Outlook toolbar case, non-experts "didn't use the toolbar's buttons at all" except Delete.
- **Solved form:** Outlook's fix, after new icons and repositioning both failed, was adding text labels, which "caused a total turnaround." The NN/g rule: a visible label at all times, not hover-only.
- **Strength:** strong.

### TX-03. "OK / Cancel" and "Yes / No" on destructive confirmations
- **Pattern:** "Cancel this booking?" with buttons [OK] [Cancel]: Cancel can mean cancel the booking or close the dialog; OK can mean proceed or merely "I understand the warning." Users reread the question, then habit-click OK without reading. The risk is the wrong destructive action, taken confidently.
- **Solved form:** Buttons that summarise the outcome, the pattern at GitHub, Stripe, and Notion: "Delete file" / "Keep file," "Delete project" / "Keep project," "Cancel booking" / "Keep booking."
- **Strength:** strong for the principle (NN/g, Apple HIG, GOV.UK converge); single-source for the product-pattern claim.

### TX-04. "Submit" names the software's act, not the user's outcome
- **Pattern:** NN/g: "Submit describes what the software does with your data, not what you get." The guideline form: 2 to 4 words, verb plus noun where ambiguous: "Send invoice," "Continue to payment," "Save changes," in place of Submit, Next, OK.
- **Solved form, as a changelog act:** Microsoft's Bot Framework Emulator, v4.3.0 (March 2019): "Renamed 'submit' button to 'save' in endpoint & service editors."
- **Strength:** single-source for the rename; strong for the guideline.

### TX-05. Placeholder text standing in for the label
- **Pattern:** NN/g, "Placeholders in Form Fields Are Harmful": the label disappears on typing, so the user must delete their entry to re-read it, cannot check their work before submitting, and cannot recover from errors. Seven harms are enumerated, including short-term-memory strain, filled fields becoming less noticeable, and placeholder text mistaken for pre-filled data.
- **Solved form:** A persistent external label, with placeholder text used only as an example or format hint; floating labels as a partial compromise.
- **Strength:** strong.

### TX-06. Branded and internal jargon as navigation labels
- **Pattern:** NN/g's intranet research: employees "can't find things"; generic and branded terms have "low information scent," and users are "reluctant to click" because they are unsure what lies behind the label. Findability failure follows without any functional defect underneath.
- **Solved form:** Rename to "old, well-known words instead of new, made-up words." Where a label cannot change: show the lower-level items in the dropdown, add descriptive text beside the jargon, subdivide the landing page.
- **Strength:** strong.

### TX-07. Technical terms in ordinary forms
- **Pattern:** NN/g usability research with users aged 65 and over: "'Email Format', what does that mean? I put 'I'm not sure' because I don't know." "I don't know what 'URL' means." "Is this a website or a web page?" A Japanese e-Phone site's "Checkout" was not understood even translated. The failure mode is silent: the default or wrong option is left selected.
- **Solved form:** The guideline: define web and browser terms in place where they must be used; avoid them where they are not necessary.
- **Strength:** strong.

### TX-08. Proprietary terms presented undefined at the decision point
- **Pattern:** An independent usability study of Duolingo's Super Learners page (10 users, 5 new): "Unlimited hearts, I still have no idea what that means. Unlimited legendary, I have no idea what that means," with no way to click through and learn more, at the paywall.
- **Solved form:** None shipped in the source; the study recommends defining all product-specific terms in onboarding plus a persistent dictionary or info feature.
- **Strength:** single-source, small sample.

### TX-09. A name that states the reciprocal of the behaviour
- **Pattern:** Factorio: "It makes no sense that Stack inserters don't stack items on belts and Bulk inserters do stack items on belts." Forum follow-on: players believed the green stack inserter "can grab entire stacks, and was disappointed."
- **Solved form:** Wube, Factorio 2.0, announced in Friday Facts #394: "Stack inserters will be renamed to Bulk inserters, and the new inserter which can place stacks of items on belts, will take the name of Stack inserter." A rename executed as a patch-note act, at the cost of re-teaching every existing player, because the name was the defect.
- **Strength:** strong (vendor primary source).

### TX-10. Renames as routine changelog acts
- **Pattern:** Vendor changelogs state the confusion directly, three independent instances: Teamwire iOS 6.1.0 (December 2026): "Role" renamed to "Job title," "helps avoid confusion with administrative roles. No functionality changed." Nextcloud Collectives 4.6.0 (August 2026): "Done" renamed to "Preview" "to avoid confusion," and a team-overview button removed because it "caused too much confusion." Paydock Release 78: "Edit Service" renamed to "Save." A fourth, from a mod changelog for Diablo II Resurrected (D2R Reimagined 3.0.0): "Item Upgrade as a name was flawed and confusing," the system renamed to "Enchantments."
- **Strength:** single-source per product, four independent instances of the same act.

### TX-11. An action name with no destination
- **Pattern:** Gmail's Archive: "Archive is the most useful button in Gmail and the least understood. People avoid it because they are not sure where the mail goes." No Archive folder exists; archived mail lives in All Mail and is found through a search operator. "Move to" and "Label" are likewise confused: Move removes the Inbox label, Label only tags. Users confuse archive with delete and leave "20,000 messages in the inbox," or conclude mail was deleted after a swipe-archive.
- **Solved form:** Partial only: a Gmail setting switches button labels from icons to text. Google has shipped no rename in the sources found.
- **Strength:** thin (secondary guides, consistent across several).

### TX-12. Misleading labels make present features read as missing
- **Pattern:** MyLA 3-1-1, App Store (1.5/5, 479 ratings): a reviewer correcting other reviews that claimed features missing: "Features are labeled in a misleading way that might lead us to believe that we have to do more work than we did previously. There is no sign to indicate that's the case. This is not obvious!"
- **Consequence:** The rating prices a labelling defect as a functionality defect; other reviewers report the features absent.
- **Strength:** single-source.

The vendor-vocabulary failure (the supplier's name for the part against the user's name) is carried as FR-09 in Part 1, where it belongs by intent; it is also the largest text finding in the dossier by consequence, because it produces zero-result searches for parts that exist.

## Section C — Components: search, filter, list, detail, form

### CM-01. Search component: matching rules are the component
The component-level findings behind FR-01, FR-02, and FR-04, stated as component behaviour: a search that does not normalise separators and case on both sides of the match, does not index the alternate identifiers (manufacturer number, internal SKU, barcode, customer number, retired number), and does not tolerate a one-character typo or a synonym, is not a weak search but a broken one for identifier-driven stock. Baymard's 2026 B2B benchmark puts the failure rate at 56% of sites for search support overall. The EPC world's OneSearch (FR-01) is the same component built to the opposite standard.
- **Strength:** strong.

### CM-02. Search component: the query and the filter state are part of the component's contract
Behind FR-03: the results page that clears the query (37% of sites) and the filter set that resets on refresh, back, or return from detail (Maxpanda, Poshmark, MapGenie, Scale Insights) share one defect: the component treats the user's working state as disposable. The evidenced good form persists both, in the URL or the session, and restores them on return.
- **Strength:** strong for the benchmark leg; the product pattern repeats across four unrelated products.

### CM-03. Filter component: applied state invisible, no counts, no removal
- **Pattern:** Baymard's filtering benchmarks: only about 16% of major sites offer a genuinely good filtering experience, and about a third are "bad enough to harm product finding." In the B2B summary: 20% lack an applied-filters overview, 14% force single-select within a facet. Users cannot diagnose why results look wrong, and filter combinations silently reach zero.
- **Solved form:** Live hit counts per filter value; applied filters shown as visible items above the list with one-click removal; multi-select within a facet, conjunction across facets; category-specific filters for every attribute shown on list items. Home Depot is the cited good example.
- **Strength:** strong.

### CM-04. Sort component: the default sort is a claim about the range
- **Pattern:** Baymard: users judge a list from its first items; a price-only or alphabetical default makes the range look narrow, cheap, or expensive. 24% of desktop sites fail the diversity-based default; the mobile effect is worse. B2B adds a missing-sort dimension: 69% miss a sort type, availability and lead time among them.
- **Solved form:** Diversity-based relevance by default (every product type above 10% of the list represented in the first 20 desktop or 10 mobile items), with price, rating, best-selling, and newest available, plus availability in B2B contexts. Home Depot's "Best Match" is the cited good default.
- **Strength:** strong.

### CM-05. List component: density and deciding specs, table against grid
- **Pattern:** Baymard's B2B study (168 sessions, engineers and purchasers): "Users select and reject products based on the list item information," and "100% filtered, or attempted to filter." A card grid or quick view hides the deciding specifications and forces every candidate open. Minecraft's Creative inventory carries the game form, from the official feedback site: "The creative inventory is an absolute mess! Try searching [enchanted books]: 10 rows of enchanted books and 3 potatoes," with a request for sort by type, family, relevance, and recent, and filter by type.
- **Solved form:** For specification goods: a product table on desktop (scan and compare wide spec arrays), a card list on mobile, the deciding specs inside the list item, the detail page as confirmation, and no Quick View. The game comparators praised in independent audits are Terraria's sort plus favourite lock, Stardew Valley's organise-by-type, and The Long Dark's category tabs: patterns that scale as the item pool grows.
- **Strength:** strong for the Baymard leg; single-source for the Minecraft leg; thin for the audit surveys.

### CM-06. Detail component: the record that cannot answer the field question
Behind FR-14: the detail view missing parts images, closed work orders, and asset history on the mobile build (Fiix), parts usage absent from the work-order history list (MaintainX), and a removed asset-history view (UpKeep). The component defect is field selection: the detail view was composed for the desktop's questions, and the field's questions (what is this, what was done to it, what does it have on it) are the ones unanswerable. MaintainX's shipped answers are the History tab on the part record and a report builder for parts-by-asset.
- **Strength:** single-source per product, three convergent products.

### CM-07. Autocomplete component: the list that resets before the click
- **Pattern:** Limble, GetApp review headed "Slow, Buggy, Unreliable, Tedious": "Parts search page is terrible, the part you're looking for will appear as you type in the number but the list resets itself before you can click on the part." The same review: parts put on a work order "often don't save," and comments "save with words in different order than typed."
- **Consequence:** "Immense amount of wasted time. I'd rather just go back to using greasy pieces of paper."
- **Strength:** single-source.

### CM-08. Form component: the same information asked twice
- **Pattern:** Baymard: 26% of sites ask for the same information multiple times; 24% show billing as a second full form from the outset; 16% of mobile sites have severe "billing equals shipping" implementation issues. The participant's words: "Normally there is an option to choose the 'billing address' for the same as the delivery address, and I'm not seeing that option here, so I have to enter all the information again." WCAG 2.2 Criterion 3.3.7 (Redundant Entry, Level A, October 2023) now makes the fix a conformance requirement: information entered earlier must be auto-populated or available for selection, security re-entry excepted.
- **Solved form:** Billing defaults to shipping, collapsed unless unchecked; any field repeating earlier input is pre-filled.
- **Strength:** strong.

### CM-09. Date component: format rejection and the far-date clicking marathon
- **Pattern:** NN/g's Priceline example: `9-3-17` rejected, `09/08/17` accepted, "although no format requirements were visible before submitting." Calendar pickers for far dates: "click next 47 times. Forget about your birthday, the older you get the more times you have to click." Format ambiguity: `03/04/25` is March 4 in the US and April 3 in the UK.
- **Consequence:** Wrong-date transactions are the named risk ("showed up at the theater, bought tickets for a different day").
- **Solved form:** Accept any separator and no leading-zero requirement; never require special characters; type-in for far past and future dates; calendar only for dates under a year out; no split dropdowns for month, day, year.
- **Strength:** strong.

### CM-10. Scan component: duplicate handling and field failure are component behaviour
Behind FR-16, FR-23, and FR-48: the scan component's contract includes what a repeat scan does (increment, never duplicate), what a fast scan sequence does to quantities (FR-16), and what darkness, a damaged tag, or a torch reset does to the session (FR-48). The products that market the opposite behaviour (automatic quantity update on duplicate scan; duplicate-scan suppression in counting, FR-18) treat these as component features, which is where they belong.
- **Strength:** as per the underlying items.

## Section P — Controls placement

### PL-01. Hidden navigation cuts discoverability in half
- **Pattern:** NN/g's quantitative study (179 participants, 6 live sites, desktop and phone): "Discoverability is cut almost in half by hiding a website's main navigation." Content discoverability over 20% lower with hidden navigation; navigation used in 27% of desktop tasks when hidden against 48% visible and 50% combo, and 57% on phone when hidden against 86% combo; task time at least 39% slower on desktop and 15% slower on mobile; self-rated difficulty 2.6 hidden against 2.1 visible.
- **Solved form:** Visible navigation, or combo navigation (some links visible, the rest hidden); on phones, visible links where there are four or fewer top-level destinations.
- **Strength:** strong.

### PL-02. Reach: primary controls at the top are out of the working hand
- **Pattern:** Steven Hoober's field observation of 1,333 people: 49% use a phone one-handed, 36% cradled, 15% two-handed; 67% work with the right thumb. The natural thumb zone is roughly the bottom third to half of a modern large phone, and the proportion shrinks as screens grow. Frequent actions placed top or top-left require a grip shift or the second hand on every use.
- **Solved form:** Three to five primary destinations in a persistent bottom tab bar inside the natural arc; top corners reserved for infrequent and destructive actions.
- **Strength:** strong for the grip distribution; the thumb-zone banding itself is a model, not a measured outcome.

### PL-03. Target size: the glyph is not the hit area
- **Pattern:** Icons shipped at visual size (20 to 24px) used as the hit area; taps land on the neighbouring control. The floors: NN/g 1cm by 1cm; Apple 44 by 44pt; Material 48 by 48dp; WCAG 2.2 AA floor 24 by 24 CSS px. UXCam's 2025 benchmark of 1.6 billion sessions: an average of 0.18 rage taps per session (3 or more taps in the same spot within 300ms). At Carrefour Banco, removing a non-functional calendar icon users kept tapping cut rage taps by 50%; making a press-and-hold button also work on tap cut support tickets about that button by 42%.
- **Solved form:** Pad the invisible hit area to 44 or 48 even when the glyph is 24px, with at least 8px between adjacent targets.
- **Strength:** strong.

### PL-04. Dead and error clicks at scale
- **Pattern:** FullStory's 2025 benchmark (9.5B web sessions, 4.1B mobile sessions), as reported in secondary coverage: mobile error clicks up 667% year over year; dead clicks 929 per 1,000 sessions; rage clicks up 16%; "exit after error" up 40%. Elements that look tappable and do nothing are the placement form of the failure: "a tiny 'Apply' button nested under an accordion becomes a pixel hunt on a phone."
- **Strength:** single-source (secondary reporting of the benchmark; verify against the report itself before quoting externally).

### PL-05. Gloved hands: the standard target and the gesture-only act both fail
- **Pattern:** Practitioner engineering sources on gloved data capture (warehouse, cold chain, field service): "Trying to tap a 44px button" in nitrile gloves; operators "removing gloves to tap a screen, or giving up and keying numbers in by hand"; "Swipe-to-delete, pinch-to-zoom, long-press context menus, all of these fail under gloves." Bare fingertip contact is about 9mm; a gloved finger registers 0mm (thick rubber) to 7mm (thin nitrile) on capacitive screens. Removing PPE to tap "can compromise safety."
- **Solved form:** A 60 by 60pt floor for gloved use, 80pt and above for high-frequency actions (scan confirm, submit); every gesture-only action also surfaced as an explicit button; free text replaced by scan, NFC, steppers, and picklists; rugged trigger-operated scanners (Zebra, Honeywell classes) instead of screen-led devices.
- **Strength:** single-source per claim, mutually corroborating across two independent posts.

### PL-06. One free hand, sun, and an old phone
- **Pattern:** Practitioner analysis of field-technician apps: "Any gesture needing two hands means putting something down and picking it up again"; "A list where every row carries four icons on the right was designed for a mouse pointer"; the main action at the top means "shifting the phone in your grip, the hand that is not free." A worked example: a worker pulls a glove off over a wet hand to hit "small keyboard keys and tiny dropdown arrows" on a leaking-pipe report, while water droplets trigger phantom touches.
- **Consequence:** Stated as behaviour, not rating: reports are pushed to the end of the day, and hazard reports are completed in the system but hollow: "high participation rates masking hollow records."
- **Solved form:** A handful of elements per screen; the main action at the bottom; irreversible actions placed well away from daily ones; the camera reachable straight from the job rather than through menus.
- **Strength:** single-source.

### PL-07. The repeated-use act buried in a hamburger
- **Pattern:** A UX redesign portfolio analysing Steam Mobile's App Store reviews: "The navigation relied on a hamburger menu that buried key features. Finding what you needed required too many taps"; "The Steam Guard code retrieval in particular felt buried and slow, a process users repeat every time they log in"; miss-clicks while scrolling. The app sat at 2.6/5 in the case study. Goodreads carries the inconsistency form, from a heuristic case study: "The search bar is not consistently placed across screens: sometimes in the header, sometimes hidden behind an icon, sometimes absent altogether"; "Core actions (search, add a book, update progress) require too many taps"; an overloaded hamburger with "too many buried options, users often don't know certain features exist."
- **Solved form:** Both are proposals, not shipped patches: a persistent bottom nav with the repeated act (Guard) elevated to a permanent tab; five clear parent categories with core actions surfaced and secondary features deliberately deeper.
- **Strength:** thin (single portfolio and case study).

### PL-08. Inconsistent placement between platforms, reversed by the vendor
- **Pattern:** Discord's own post on its mobile redesign: splitting Servers and DMs into separate mobile tabs "makes it hard to mentally switch between mobile and desktop; the people and places you care about live in different areas than they do on desktop." Users on the earlier tab redesign: "how do you change your status thing now?"; a custom status "all the way in user settings"; "everything on the bottom row I don't even use."
- **Solved form:** A shipped reversal: "We Moved Servers and DMs Back Into One Spot Again," the two tabs fused back into one, plus in-line search-filter prompts because "finding the right search filters could be difficult," and server-wide search from any channel.
- **Strength:** strong (first-party follow-up post).

### PL-09. Moving familiar controls is itself the friction
- **Pattern:** Snapchat's 2018 redesign merged Friends, Stories, and DMs into one page and split Discover off: "increased difficulties with finding friends and rewatching Stories"; Stories from best friends "buried beneath stories from people users barely knew."
- **Consequence:** The "Remove the new Snapchat update" petition reached 1,223,722 signatures; daily users fell from 191M (Q1 2018) to 186M (Q3 2018), Snapchat's first-ever decline.
- **Solved form:** Snap did not roll back; it added tabs in Friends and Discover to sort Stories, Group Chats, and Subscriptions, then later rebuilt the iOS app from scratch.
- **Strength:** strong (petition count and user figures widely reported).

### PL-10. Buried settings, surfaced into the flow
- **Pattern:** Instagram's "Your Algorithm" (December 2025): topic tuning had lived in buried settings; Meta's own framing is moving controls "out of buried settings and into the feed." The fix removes the settings trip entirely: a pull-down gesture in the main feed surfaces the algorithm menu; a per-Reel more/less control works "without interrupting their scroll." The source caveats that some of it is testing and some may not ship.
- **Strength:** thin.

### PL-11. The gesture-only route, tab-scoped and undiscoverable
- **Pattern:** Threads' swipe-right-to-like and swipe-left-to-hide worked only in the For You tab, was undiscoverable elsewhere, and its later removal drew its own complaints ("I hate the new update to threads that made it more Meta-y"), alongside complaints that Threads lacks Instagram-style swipe between tabs: inconsistency between sibling apps in both directions.
- **Solved form:** None shipped in the sources found. The item is the failure mode itself: gesture-only, scoped to one surface, inconsistently matched to the sibling product.
- **Strength:** single-source.

### PL-12. Tap counts as a measured complaint in field service
- **Pattern:** A designer case study of FieldEdge (HVAC, plumbing, electrical field service; two studies, 152 and 242 participants): "Too many taps/steps" was the single most common open-ended complaint, cited 8 times in the study's coding; "Clock in/out was hidden, causing missed clock-ins and payroll overhead"; "Work orders took two extra taps to reach from the homepage"; "Key features were buried behind a hamburger menu."
- **Solved form:** The redesign put clock-in front and centre and replaced the hamburger and side panel with a persistent tab bar; the designer claims an 80 to 90% reduction in taps for key tasks and 94 to 98% of technicians rating the new screens more intuitive. Outcome figures are the designer's own.
- **Strength:** single-source (vendor-side case study).

### PL-13. Inventory menus: single-column lists, tab by tab, nothing at a glance
- **Pattern:** Starfield, in IGN's quoted line: "Starfield is a game that is roughly 30% inventory management, and yet it is shockingly bad at that task." "Each tab has to be opened individually; the list can be extremely long, forcing you to scroll instead of displaying everything at once"; "too many button presses to do basic things"; transferring to a companion is "a sluggish stumble through dialogue options, when it could simply be a menu option"; no starmap search.
- **Solved form:** Community mods, not an official patch: StarUI Inventory (compact columns showing mass, DPS, and value at a glance without selecting each item; subcategory icon filters; category weight totals) and Undelayed Menus. The winner-side contrast is Factorio (FR-53, and Part 3): the whole inventory and logistics state in a top-down overview, blueprints copying whole sections, production and consumption graphs for reconcile-at-a-glance.
- **Strength:** single-source per outlet, corroborated across several.

### PL-14. The recovery control placed where the field user is not
Behind FR-39: Sortly's Trash restore, the cure for its most-quoted review complaint, is web-app only. A restore placed on the desktop build of a product whose deletions happen on phones in the field is a placement defect riding on a functional cure.
- **Strength:** strong for the complaint; the placement fact is first-party help documentation.

---

# Part 3 — The comparative frame, by product class

For each class: the low case, the large-user-count or high-rated case, and what the winner does differently on the evidenced frictions.

## SMB visual inventory
- **Low:** Sortly: Google Play 3.7, Trustpilot 2.0, against a paradoxical Capterra 4.5. The anger concentrates in renewal repricing after lock-in (FR-58), sync lag at scale, and photo and serial handling, not in core cataloguing.
- **Winner side:** inFlow (Capterra 4.6, 504 reviews, 90+ countries) and Zoho Inventory (4.5 Capterra).
- **What differs:** inFlow publishes granular, fix-level changelogs for scanning and picking and cures its own confessed defects in versioned releases (FR-02, FR-16, FR-50). Zoho offers a free tier and same-suite integration. The low case's failures are opacity (repricing, sync) where the winner's record is a visible repair cadence.

## Warehouse and manufacturing inventory
- **Low:** Fishbowl (G2 4.0, with 0.5/5 reviews present) and Cin7 (Capterra 602 reviews, with 1-star churn reviews citing an $80k inventory-value divergence and five-month bug fixes).
- **Winner side:** Odoo Inventory and Barcode (vendor-claimed 28M users overall; G2 4.4 on a small review pool against a huge install base) and Katana (4.4 G2).
- **What differs:** Odoo's fix path is versioned Barcode-app redesigns: Odoo 18 brought a new design, RFID, multi-serial scan, and hide-quantities blind counts (FR-18); Odoo 16 brought per-operation-type scan rules. Fishbowl's and Cin7's complaints are irreversibility, module-hopping (FR-22), and sync to the wrong branch (FR-20), with no equivalent public fix record found.

## Asset tracking and custody
- **Low:** GoCodes (G2 4.5 on only 39 reviews; Google Play near 4.0 on 52 ratings, with login-breaking update reviews) and Asset Panda's split verdict (Capterra 4.6 on about 1,365 reviews against G2 3.9 to 4.2 on about 42).
- **Winner side:** EZOfficeInventory/EZO (Capterra 4.6, 1,546 reviews; G2 4.4) and Snipe-IT (G2 4.6; Ease of Use 9.6/10).
- **What differs:** One-click check-in and check-out, published pricing, and no feature gating (FR-59). The losers lose on exact-name-only search (FR-01), internet-required scanning (FR-46), and, in EZO's own case despite its winner standing, the missing forced check-in override (FR-39): winner status in this class is relative, not clean.

## Maintenance and CMMS
- **Low:** IBM Maximo (G2 4.4 on 633 reviews; Capterra 4.2, ease of use 3.7; 46% flag the UI as unintuitive on TrustRadius) and Fiix's mobile build (2.8 App Store against its own desktop's 4.6). Maximo's mobile is described across competitor and review sources as an afterthought: constant connectivity required, limited offline, dated UI, "hundreds of screens, fields, and functions," technicians resorting to paper and logging at end of shift. Implementation averages 7 months on G2's aggregate, 12 to 24 in one round-up. Two figures in this literature trace only to rival-vendor content and are not asserted here as measured: "8+ steps to close a work order," and field-technician adoption of 30 to 40% against 80%+ for modern CMMS.
- **Winner side:** MaintainX (4.8 G2 on about 1,550 reviews; 4.8 Capterra on about 1,050) and Limble (4.8 on both surfaces).
- **What differs:** A single unified mobile-first app: chat-style work-order threads, photos and voice notes from the phone, QR asset history, offline checklist capture, work-order creation and close in "under two minutes" (Limble reviews), go-live in days to weeks against months. Maximo is a modular suite licensed per module with a separate app per module. And per the preamble's second finding: the winners' complaints are depth complaints (reporting, FR-30; tier gating, FR-59; single-asset work orders, cured FR-32), never loss-of-work complaints.

## SMB ERP mobile
- **Low:** NetSuite mobile (2.2 Google Play, 2.7 App Store) and Odoo mobile (2.9 App Store) against their own mid-positive desktops; SAP Work Manager (3.1 Google Play, unmaintained since January 2023).
- **Winner side:** The desktops themselves, and SAP's replacement app.
- **What differs:** The mobile builds are read-only shadows (FR-60): hostile search syntax, no filter or sort in reports, session boots. SAP's answer was replacement, not repair: Service and Asset Manager, native, full offline, SSO, standardised checklists and material movements.

## Parts catalogues and EPC
- **Low:** Caterpillar SIS and SIS 2.0 and legacy Snap-on EPC carry no public ratings; the forum consensus is "necessary evil" and "piece of crap," with the legacy EPC's users reporting it "sometimes faster to go through a microfiche than use the new EPC" and defecting back to MicroCat where available.
- **Winner side:** Snap-on EPC 5, PartsLink24's redesigned catalogues, and TecDoc as scale incumbents; PartsLink24 is recommended by mechanics inside threads complaining about wrong dealer parts, as the self-serve fix.
- **What differs:** EPC 5's marketed fixes are exactly the forum complaints: VIN filtering at illustration and part level, OneSearch across name, number, PNC, partial, and synonym, type-to-narrow (FR-01, FR-09). TecDoc's failure mode is not screens but data linkage (FR-09). In this class the battleground is vocabulary and coverage, one layer below the interface.

## Games: city builders
- **Low:** SimCity (2013): always-online made the game unplayable for weeks at launch; city plots of 4 km² called "without a doubt its greatest failure" by veterans; GameSpot 5/10; about 2 million lifetime sales; Maxis Emeryville shut down in 2015. Offline mode arrived in 2014, "too little too late." Cities: Skylines II is the modern repeat (FR-51, FR-52, FR-38).
- **Winner side:** Cities: Skylines (2015): GameSpot 8/10; 250,000 copies in 24 hours (Paradox's fastest-selling game at the time), 500,000 in the first week, over 12 million by June 2022; 92% positive on Steam.
- **What differs:** The inverse on every friction point: offline single-player, up to 36 km² buildable (nine times SimCity's plots), vehicle-level traffic simulation, full Steam Workshop modding from launch (200,000+ items by February 2020), and a $29.99 price against full price. Paradox greenlit the game because of SimCity 2013's failure.

## Games: colony simulation
- **Low-adoption case:** Dwarf Fortress Classic, free for two decades, its depth locked behind ASCII and keyboard-only control (FR-37).
- **Winner side, two mechanisms:** the Steam edition (same product, re-released with graphics, mouse, and tutorials; 95% positive), and RimWorld, a competitor that occupied the same design space with readable graphics, mouse-first UI, and a gentler start from day one: 97 to 98% positive on Steam (Overwhelmingly Positive, roughly 245,000 reviews in one aggregate), 1 million copies before its 1.0, 4 million all platforms per the founder, 30,000+ Workshop mods. RimWorld's own residual complaint is also UI: newcomers spend "the first 5 to 10 hours mostly reading popup bubbles and menu trial-error."
- **What differs:** Accessibility as the product, not as a later edition: readable graphics, mouse control, and pacing (RimWorld's AI Storyteller and selectable difficulty as the onboarding ramp).

## Games: inventory-heavy, the temporal pair
- **Low and winner in one product:** No Man's Sky, launch against post-updates (FR-57). The quantified arc: above 210,000 concurrent at launch, down 88% in two weeks; Overwhelmingly Negative to Very Positive over eight years, on about 40 free updates and no microtransactions. The recovery was bought with the exact frictions this dossier catalogues: inventory limits relaxed, the inventory UI revised, base building and multiplayer added, new-item flagging, split-stack.
- **The standing contrast:** Factorio (97 to 98% positive, Overwhelmingly Positive, roughly 194,000 to 236,000 reviews by snapshot; median player 191 hours in one sample) never needed the arc, because its differing behaviour is systemic: the whole inventory and logistics state visible top-down, blueprints copying whole production sections, priority and filter settings on splitters, production-against-consumption graphs for reconcile-at-a-glance, construction robots executing the plan. Starfield's vanilla inventory (FR-13 in Part 2, PL-13) is the current low case against it, and its fix so far is third-party mods, not a shipped patch.

## Cross-class conclusions
1. **Most-solved frictions:** scanning reliability and identifier search. inFlow and Odoo publish fix-level changelogs; EPC 5 markets synonym and VIN search as headline features; ONI and MaintainX shipped fuzzy and relevance-ranked search in 2025 and 2026.
2. **Least-solved frictions:** reporting and export (FR-30), override and undo (FR-39), and update regression (FR-43). No vendor in the software set evidences a real fix for any of the three. A product entering this space with those three cured holds ground the incumbents have left open for years.
3. **Pricing friction is a timing friction.** Every severe repricing case (Sortly, Katana, Asset Panda, GoCodes) lands after the customer's data is fully catalogued; the reviewers name lock-in as the mechanism.
4. **Mod adoption is a friction instrument.** Where a game leaves a friction uncured, the mod that cures it measures it: Pick Up and Haul at 1.78 million subscribers, StarUI against Starfield's menus, the Shulker Box Tooltip against unreadable containers. A top mod category is a negative-review theme that found a constructive outlet.
5. **Launch verdicts are permanent in the aggregate.** CS2's recent reviews recovered to roughly 76 to 81% positive while its all-time rating stays Mixed; NMS needed eight years to reach Very Positive. The cost of shipping find, identify, and count friction is paid for years, in the score itself.

---

# Part 4 — Mapping to the tracker: surfaces, persona tasks, and candidate register rows

The mapping below names, for each distilled finding, the tracker surface it touches, the persona task that exercises it, and the standing register ground it neighbours. Candidate gap-register rows are **proposed, not filed**; filing is a separate act. Proposed IDs use a CAND-FR prefix to keep them clear of the register's standing families.

| Candidate row (proposed) | Finding | Tracker surface | Persona task | Standing ground it neighbours |
|---|---|---|---|---|
| CAND-FR-01 Search normalisation and synonym bridge | FR-01, FR-02, FR-04, FR-09 | Targeting palette and search; register search | Motor T Maintainer parts lookup (NSN/CAGE/PN in counted acts); Material Control find | Gap §14 (MT-01..MT-11), §9 (RP) |
| CAND-FR-02 Scan-session integrity under speed and volume | FR-16, FR-17, FR-48 | Count sessions; scan flows in custody and receiving | Tool Room Custodian draw and return; Motor T Maintainer counts | Gap §5 (SF5, unscoped counts), §14 |
| CAND-FR-03 Blind count, recount with reason, undo last entry | FR-18, FR-39 | Count sessions | Custodian and EAF Maintainer count flows; QA recount | Gap §5 (SF2, SF5) |
| CAND-FR-04 Custody override with reason (forced check-in) | FR-39 | Custody and check-out acts | Custodian; External Custody Holder return | Gap §4 (CB custody contracts) |
| CAND-FR-05 Reopen and correct closed records without deleting them | FR-40, FR-41 | Work packages; count sessions; custody records | Work Center Supervisor close and correct; Maintenance Control | Gap §4 (CB), §7 (CP) |
| CAND-FR-06 Transfer in context, from the record in hand | FR-22, FR-23, FR-13 | Record detail; plate and media landing | Custodian move; Expediter transfer | Gap §15 (MA-01..MA-18), §13 (SH) |
| CAND-FR-07 Notes and instructions travel with the work | FR-29 | Work packages; pick and issue lists | Expediter; Maintenance Control | Gap §4 (CB), §14 |
| CAND-FR-08 Reporting and export that answer without a spreadsheet | FR-30 | I/O workspace; home analytics | QA / Programme Auditor audit pulls | Gap §6 (IO), §9 (RP) |
| CAND-FR-09 Offline-first field capture with a documented boundary | FR-45, FR-46 | Packs, store, and sync machinery; mobile face | Gated-Side Operator; Motor T Maintainer in the motor pool | Gap §5 (SF), §14 |
| CAND-FR-10 Session persistence: no silent logout, no work loss on re-entry | FR-45, FR-47 | Session and auth layer; all form surfaces | Every persona's resume-a-task flow | Gap §9 (RP), §11 (IC) |
| CAND-FR-11 Field-condition controls: glove-size targets, no gesture-only acts, primary act low | PL-03, PL-05, PL-06 | Shell and component system | EAF Maintainer and Custodian one-handed flows | Gap §12 (ZP), §13 (SH) |
| CAND-FR-12 Visible navigation; repeated acts never buried | PL-01, PL-07, PL-09, PL-12 | Shell rail and navigation | All personas' first-minute orientation | Gap §13 (SH-01..), flow-navigation design legs |
| CAND-FR-13 Copy that names the exact failure and the exact outcome | TX-01, TX-03, TX-04 | Form surfaces; act layer confirmations | Document and submit flows, personas 3, 5, 10 | Gap §9 (RP), §16 (FL, vocabulary discipline) |
| CAND-FR-14 New-arrival flagging and list sort orders | FR-07, FR-56, CM-04 | Register lists; receiving | Expediter receiving; Custodian stocking | Gap §9 (RP) |
| CAND-FR-15 Container contents readable without opening the container | FR-15 | Spatial and kit views; place and kit-case surfaces | Custodian kit issue; EAF Maintainer placement | Gap §15 (MA), §13 (SH) |
| CAND-FR-16 Update-regression discipline on the checkpoint line | FR-43 | Critic practice, not a build surface | Blind persona challenger (§5F) re-runs standing flows per checkpoint | WEBAPP-LOOP-PLAN §5A, §5F |
| CAND-FR-17 Detail views answer the field question on the field build | FR-14, CM-06 | Record detail; mobile face | Motor T Maintainer history lookup; EAF Maintainer record open | Gap §14 (MT), §9 (RP) |
| CAND-FR-18 Approval and notification symmetry: the approver is told, the editor does not broadcast | FR-33, FR-49 | Queues; notification layer | Section Chief approvals; Supervisor holds | Gap §4 (CB), §5 (SF) |

---

# Evidence gaps — where the record ran thin

Named, per the depth discipline, rather than padded:

1. **EPC and dealer tools carry no public ratings.** The SIS, TecDoc, and legacy EPC evidence is forum- and FAQ-grade. The friction is consistent across years of threads, but no star or adoption number exists for these products, and none is invented here.
2. **No named WMS pair.** No warehouse-management-system low-against-winner pair with ratings was found; the warehouse evidence stands at the app and device level (FR-48, FR-50, PL-05, PL-06), not as a WMS product comparison.
3. **Two CMMS figures are rival-sourced.** The Maximo "8+ steps" and "30 to 40% adoption" figures trace to competitor content and are flagged in place, not asserted.
4. **FullStory's rage-click figures (PL-04)** were reached through secondary reporting, not the benchmark report itself.
5. **Three placement case studies are designer portfolios** (FieldEdge PL-12, Steam Mobile and Goodreads PL-07): their complaint coding is usable, their outcome figures are their own.
6. **Starfield's Steam percentage and Dwarf Fortress Classic's sales** were not captured in this pass; the Starfield and DF comparisons are quantified on one side only, as flagged in place.
7. **TecDoc's mitigations** (synonym bridging, sync governance) come from integration analyses, not from a vendor fix record; no reviewer-verified cure exists in the evidence.
8. **Approval-chain friction inside SMB CMMS** is thinner than expected: the strong evidence is ServiceChannel's contractor side and Fracttal's missing approver notifications. Multi-step purchase-order approval complaints inside SMB CMMS reviews themselves were not found at depth; the PO friction that is evidenced is tier gating (FR-59).

## Closing note

This dossier is research. It changes no register row, no plan, and no build. Its candidate rows stand proposed in Part 4 for a separate filing act, and its findings stand available as ammunition to the blind persona challenger and to the next critic passes, under the standing rule that a claim passes only when the best attack fails on evidence.
