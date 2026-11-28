# Updates Summary

## 2026-11-28

- In both the Content Portal and Studio Admin, the path at the top of a screen now says "Details" when you open an item, instead of a long code.
- The Training page's title in search results now names the dance styles currently shown on the website.
- The Content Portal user manual now shows real screenshots of Page Text and Dance Styles, with a new page on filling in a dance style. Every other screenshot was refreshed so the menu matches what you see.
- The Studio Admin user manual has a new page on the registration policy: how to edit the class guide and choose whether parents see it in full, behind a "Read the class guide" button, or not at all.

## 2026-11-27

- New Page Text section in the Content Portal (for Content Owners). You can now change the small label, the big heading and the introduction at the top of the About, Training, Instructors, Performances, Press & Media, Support, Careers and Contact pages. Changes appear on the website as soon as you save.
- In the heading box, each new line starts a new line on the website. Leaving the introduction empty hides it.
- Each page has a "Restore original wording" button and a "View page" link. The list shows which pages have been edited, when, and by whom.
- The home page is now in Page Text too: the big heading at the top and the heading and text of every section, including "A shared Journey in dance, from Oman to Chicago".
- The About page's Our Story, Our Vision and "What Malhaar brings together" (including the four tile names), and the Training page's closing "Join us in Wood Dale & Elgin" section, can now be edited as well.
- In text boxes, leave a blank line to start a new paragraph. Leaving a section's text empty shows just its heading.
- New Dance Styles section in the Content Portal. It lists the same dance programs you manage in Studio Admin, so there is now one list of styles for registration and the website.
- For each style you can write the short summary shown on the home page, the text shown on the Training page, who it is for (for example "Adults"), and choose a photo. Styles that already appear on the website start with their current wording and photo.
- A Content Owner switches each style on or off for the website and sets the order. Switched-on styles appear on the Training page, on the home page, and as choices in the contact form. Until at least one is switched on, the website keeps showing its current four styles.
- Adding or renaming a style is done in Studio Admin, under Programs, and the website follows automatically. A program made inactive there disappears from the website.
- Bharatanatyam and Bollywood are switched on as the website's dance styles from the start, with the same wording and photos visitors see today. Mohiniyattam and Semi Classical will show again once they are added as programs in Studio Admin and switched on in Dance Styles.
- The Inquiries screen's topic filter now lists every topic messages have actually been sent under.
- You can now choose how the registration form shows the class guide (Studio Admin → Settings → Registration Policies): the full guide as today, a "Read the class guide" button that opens it, or hidden completely so the guide is not on the website at all.
- When the guide is hidden, parents still have to tick the agreement, and each registration still keeps the exact guide wording in force at the time. Changing this setting does not create a new policy version.
- The rest of the website's wording can now be changed in Page Text: the Performances page (introduction, the list of kinds of performances, and "Invite Malhaar to perform"), Press & Media (the list of kinds of coverage, also shown on the home page, and the media inquiries section), Support ("Get Involved" and its introduction), and Careers (the message shown when no position is open, and the application section).
- The Ananta Festival pages now appear in Page Text too: the introduction, About the Festival, the section headings, the Sponsors and Festival Contact boxes, and the closing "More than a single event" section. Each festival's own heading, dates, venue and artists are still changed in Festivals.
- Lists of tiles (such as the kinds of performances) are typed one per line; leaving the list empty hides the tiles.
- The Content Portal user manual has been updated with new sections on Page Text and Dance Styles, and on where to change the registration form's class guide.

## 2026-11-17

- All of the website's photos and videos, the studio logo, expense receipts and uploaded documents are now stored in the studio's own Cloudinary account. All 350 existing files were copied over and checked one by one, and nothing was lost.
- All studio records (families, students, classes, billing, payments and website content) have been moved to the new Supabase database. Every record was checked against the old copy, and nothing was lost.

## 2026-11-02

- Every section heading on the website now uses the same elegant italic lettering as "Arts thriving", instead of mixing plain capitals with italic words.
- The flower backgrounds on the home page are now much paler, so the writing on top of them is easy to read.
- Each home page section's background can now be changed in Website Settings by choosing a picture from the Media Library. Removing the choice brings back the original flowers, and any picture is shown pale so text stays readable.
- New Careers page, linked from the menu and footer, listing the positions you are hiring for. Each Apply button opens the job application form with that position already chosen, or your own application link if you added one.
- New job application form on the Careers page, with only job questions: name, email, phone, position, experience, availability, an optional PDF resume (up to 4 MB), and a message. People can also send a general application when no position is open.
- Resumes are stored privately: only signed-in Content Portal users can open them, and each opening link stops working after a few minutes.
- New Job Applications screen in the Content Portal, separate from Inquiries, with a position filter, each applicant's answers, an Open resume button, and Reply by email. Owners can delete an application, which also removes its resume.
- New job applications appear in the portal's bell and send the usual staff email alert. The contact form no longer offers "Job Application" as a topic.
- While at least one position is published, the home page also shows a "Join our Team" section listing them.
- New Job Openings section in the Content Portal to add, edit, publish, archive, and permanently delete positions.

## 2026-10-17

- Aiden's empty $0 October bill was removed. His class ended in September and nothing was owed or sent for October.

## 2026-10-16

- The Onam Dance fee now appears under August, the month it was for. Every Onam student has an August bill of $160, and the nine Onam payments already received moved there with it. October bills no longer include Onam.
- Raynav's duplicate record was removed and Raynav and Zenav are now in one family, so both receive the sibling discount. The unused Bollywood SJ 1 charge was removed.
- Nizana's Bharatanatyam Beginner WoodDale class was added from September 10, so she now receives the multiple-class and sibling discounts.
- Hannah's $20 September payment was recorded, so her bill is paid in full.
- New Outstanding Fees page: one list of every student who still owes money, across all months, with the month, the classes still pending, what was paid, and what is still due. Choose a class (for example Onam) to see how many students still owe for it and the total. Open it from Billing, or by clicking the dashboard's unpaid bills or outstanding amount.
- A class stays pending until the student's whole bill is paid, unless the payment was recorded for that class. A payment that isn't for a specific class is shared across the bill's classes, so the class amounts always add up to exactly what the student still owes and never count the same money twice.
- The Outstanding Fees list shows 20 bills per page (10–100 to choose from), with the totals always covering every bill.
- The fee message to parents is now itemized: for each month and child it lists every class with the number of classes and the price per class after discounts, any one-time fee, what was already paid, what is still due, or the credit if they paid more. The amounts listed for each class always add up exactly to the child's total. Earlier months that still have money owed are included, with a total for all of them. It ends with your payment note asking parents to reply when they pay.
- The default monthly fee email uses the same itemized breakdown and closing. A fee email you have already customized in Settings keeps your wording until you choose Reset to Default.
- Avisha Talele's $200 payment is now split as confirmed: $60 pays her September bill in full and $140 goes to October, leaving a $60 credit on October.
- Aashna Nair's duplicated $60 September payment was removed. Her one real $60 payment stays on September, which now shows $35 still due; October shows $93 still due.
- Hannah Mariam Cherian's enrollment now ends after the one September class she attended. September shows $20, and her October charge was removed. Her $20 payment will be recorded once its date and method are confirmed.

## 2026-10-15

- Each public page hero now has its own more visibly different default colour treatment. The available choices use clearly distinct blush, gold, violet, teal, deep plum, crimson, sunset, and sage green backgrounds, with matching background artwork instead of a near-identical wash across pages.
- In Website Settings, each hero background choice now shows its colour treatment in the dropdown, so the website team can choose visually as well as by name.
- The hero colour choices and their previews are now more clearly separated, making every colour family easy to tell apart before selecting one.
- The Ananta Festival page now shows a page-shaped loading view while it finds the newest festival edition and loads its details, rather than briefly showing a blank page.

## 2026-10-15

- Saving changes to an inactive class (for example renaming it) no longer resets its last class date to the day of the edit, which could have removed that class's charges from the current month's bills. Editing a class also no longer risks switching a seasonal class back to regular pricing.
- Re-enrolling a student in a class now starts a new enrollment and keeps the earlier one exactly as it was, so months already billed for the earlier enrollment stay correct.
- A student who leaves and rejoins a class in the same month is charged for the classes in both periods, once.
- A student can no longer be given two overlapping enrollments in the same class, and an enrollment's last class date can no longer be set before its first billable date.
- A student who joins partway through a month is never charged more than a full-month student, and is not charged for weeks after a class has ended.
- Deactivating a student no longer removes the sibling discount from their brother's or sister's earlier bills for months both children attended.
- A seasonal or performance fee is charged only once per student, even if the student is removed from and added back to that program.
- If a payment was recorded for a class that later stops being charged on that bill, the payment is kept and the bill is marked for review so you can decide where it belongs.
- Monthly billing no longer creates empty $0 bills for students with nothing to pay that month.
- Refunds can now be edited without accidentally turning them into payments.
- The dashboard's outstanding amount now shows only money still owed; a family's credit no longer lowers the total other families owe.
- Saving changes to an inactive dance program or teacher can no longer accidentally make it active again.
- The leftover test sign-in account, test class, and test registration from earlier system checks were removed. No real student, family, bill, or payment was affected.

- Monthly billing now refreshes the complete month even when a bill already has an amount or recorded payments. Newly added classes, corrected session counts, and class-status changes can no longer leave part of a student's bill stale or missing.
- Recalculating an older month can no longer duplicate a one-time seasonal or performance fee that is already recorded in another month.
- The Bharatanatyam summer break now correctly ends in August. September charges for active students were restored from their enrollment dates, while Hannah's uncertain final bill was left unchanged for manual confirmation.
- September and October billing was fully cross-checked and repaired: stale class amounts were updated, missing October Onam charges were restored, and all existing payments were preserved.
- The remaining isolated browser-test student, family, class, and empty bill were removed after confirming they had no payments or shared records.

- Saving the actual number of regular classes held now immediately updates that month’s class fee and every affected student balance. Existing payments stay recorded and are applied to the newly calculated amount.
- Recalculate now works on bills with payments. It refreshes class fees and discounts without deleting or changing payment history, then updates the remaining balance or credit automatically.
- Empty zero-dollar monthly bills are repaired when an eligible enrollment exists, rather than remaining incorrectly marked as paid.
- Deactivating a student or ending an enrollment now asks for the last class date and charges the final month only through that date. An inactive student who still has an active enrollment now shows a Set Last Class Date action so older records can also be completed correctly.
- Deactivating a class now asks for its last class date, limits the final month’s session count to that date, and excludes later months.
- Payments can now be assigned to a specific class or kept as a general payment covering multiple classes. Each payment can be edited later, and a bill shows how much was paid toward each class.
- The payment form now clearly supports a custom amount for either a partial payment or an overpayment.
- Jia Mathew’s missing September bill has been restored at $60 for three Bharatanatyam classes.
- Evaniya Ann Moolayil’s $160 October payment is now assigned to Onam Dance. Her corrected October bill is $217, with $160 paid and $57 remaining; Onam no longer appears as an outstanding class.
- Hannah Mariam Cherian’s account was audited. No $20 September payment is stored in her payment history, so no payment or last attendance date was invented; her exact last class date still needs to be entered before her final bill can be corrected.

## 2026-10-14

- You can now be signed in to Studio Admin and the Content Portal at the same time in the same browser. Signing in to one no longer signs you out of the other, and there's no more "switch portal" message on the sign-in pages.
- Each portal still has its own sign-in. Signed in to only one, you can open only that one. Signed in to both, you can use both.
- While you are signed in to both, the sidebar shows a "Go to Content Portal" or "Go to Studio Admin" link to jump straight to the other.
- Signing out of one portal leaves the other signed in. On a shared computer, sign out of each portal you used.
- The account icon at the top of the public website has been removed, leaving just the logo and the menu button. To reach Studio Admin or the Content Portal, use their usual addresses. Each portal has its own sign-out button.

- A new printable Content Portal guide is now available for the website team. It explains signing in, using the Content and Admin portals together, each person's role, and the full process for preparing, reviewing, publishing, and checking website updates.
- The guide includes step-by-step instructions for festivals, performances, press items, public profiles, the Media Library, website inquiries, website settings, user access, and change history, plus troubleshooting and a ready-to-use publishing checklist.
- The guide now includes real views of the Content Portal, so the website team can recognise each area before using it.
- The Content Portal guide now also shows the actual forms used to add festivals, performances, press items, and public profiles, plus the file-upload and new-user windows. This makes it easier to follow each step while entering website content.

- The Content Portal has a new Inquiries section. Every message sent from the website's contact form is now kept there, newest first, with the visitor's name, topic, message, and the date it arrived.
- Opening an inquiry shows the full message with the visitor's email, phone, and student details, and marks it as read. From there it can be marked as replied, archived, or put back to new, and a Reply by email button opens a ready-addressed email.
- The list can be searched by name, email, or message and filtered by topic and by status. Archived inquiries are hidden unless asked for.
- A bell in the Content Portal's header shows how many inquiries are new and lists the latest few. It refreshes about once a minute.
- Both Content Owners and Content Editors can read and handle inquiries.
- A message from the contact form is no longer lost if the email alert cannot be sent: it is saved first, and the visitor is told it was sent. The email alert to staff still goes out exactly as before.
- To keep junk out of the list, one visitor can send at most five messages an hour.
- Entering a wrong password on either sign-in page now shows "Invalid email or password." Before, the page showed nothing and simply stayed as it was. If sign-in fails for another reason, the page now says so and asks to try again.
- The bell in the Content Portal now reads its count correctly to screen readers, and says "1 new inquiry" rather than "1 new inquiries".
- Nothing in Studio Admin was changed.

## 2026-10-13

- The Content Portal now has a working section for each part of the public website: Festivals, Performances, Press & Media, a Media Library, Public Profiles, and Website Settings. Like the portal's sign-in, these become usable once the approved setup has been applied and the first Content Owner has been created.
- Festival editions can be added and edited in the portal: year, date, start time, venue, summary, ticket link, artists with optional biographies and photos, posters, gallery photos, videos, and sponsor logos with links.
- Performances can be added with a date, venue, summary, full description, cover image, video link, and photo gallery. Each published performance gets its own page on the website, and the Performances page lists them as cards. Until the first performance is published, that page keeps its current photo grid.
- Press items can be added with a headline, publication, type, date, short excerpt, a link, a feature image, and an attached PDF. Published items appear as cards on the Press & Media page.
- The Media Library holds every image, video link, and document the website can use. Images and PDFs up to 4 MB can be uploaded; longer videos are added as a link, such as YouTube. Each image carries a description for screen readers, an optional photo credit, and a focus point so the subject stays in frame when the picture is cropped. The library shows where each file is in use, and a file in use cannot be deleted.
- Founder and instructor profiles can be edited in the portal, each with a switch that decides whether it is shown on the website, and they can be put in the order they should appear.
- Website Settings lets a Content Owner change the contact email, phone number, WhatsApp link, Facebook and Instagram links, the home page's introduction, and the description shown in search results. Changes appear in the menu, the footer, and the Contact and home pages.
- Everything in the portal starts as a draft. Only a Content Owner can publish it, take it back off the website, archive it, or restore it. Changing something that is already live returns it to draft until it is published again, and the portal says so before saving.
- Content Editors can write drafts and add files, but cannot publish, change anything that is live, or manage users.
- A Preview button shows a draft festival or performance exactly as its website page will look, before it is published.
- A Content Owner can add other content users, change their role, turn off their sign-in, and set a new password for them. The portal always keeps at least one active Content Owner.
- A History page lists every change made in the portal: who did what, and when.
- The Content Portal now looks and works like Studio Admin: the same collapsible sidebar on the left, the same top bar with a page trail and an account menu, and the same sign-out button at the bottom of the sidebar. Sections only a Content Owner can use are grouped under "Manage" and are hidden from editors.
- The festival, the two founder profiles, and the website's contact and social details have been moved into the Content Portal, already published, so they can be edited there. The website now reads them from the portal; visitors see exactly what they saw before.
- The festival posters, the artist's video message, and the founders' portraits are now kept in the website's file storage and appear in the Media Library, along with the six Performances page photos, ready to be used in new content.
- In Studio Admin, the Dashboard link in the sidebar is now highlighted only on the Dashboard itself, instead of on every page.
- The six photos on the Performances page are now managed in the Content Portal, as the gallery of an entry called "Performance Highlights". The page looks the same as before, and photos added to or removed from that gallery change the page. The four performance photos on the home page come from the same place.
- Photos in any published performance's gallery now appear in the Performances page's photo grid. A performance that also has a cover image is shown as a card linking to its own page.
- "Performance Highlights" has its own page on the website showing the six photos.
- The Media Library can now take much larger files: images up to 10 MB and videos up to 100 MB, uploaded directly from the computer. Videos no longer have to be added as a link, although that still works. PDFs stay limited to 4 MB.
- Videos uploaded to the Media Library are compressed automatically before visitors see them, so they load faster. A newly uploaded video can take a minute or two before it starts playing on the website.
- Website Settings has a new "Site images and video" section, where a Content Owner chooses the home page's opening video and its still image, the founders' photo used on the home and About pages, and the picture for each training program. A change appears on the website straight away, and removing a choice brings back the original.
- The website's existing photos and videos have been moved into the new storage. The home page's opening video is now delivered at about a third of its original size, so it starts sooner.
- The logo uploaded in Studio Admin Settings is now the logo everywhere: the public website header and menu, the registration form, both sign-in pages, and the Content Portal, as well as the admin sidebar and emails as before. The current Malhaar logo has been uploaded there, so nothing looks different today; uploading a new logo in Settings now changes all of those places at once.
- Another 85 photos from Malhaar's Facebook and Instagram pages are now in the Media Library, ready to be chosen for a page. They are not shown anywhere on the website yet. Each still needs a proper description written before it is used.
- The Performances page now shows 41 photos instead of 6. Thirty-five on-stage and performance photos from Malhaar's Facebook page were added to the "Performance Highlights" gallery, each with a description for visitors using a screen reader. Posters, selfies, backstage snapshots, and pictures too small to look good were left out.
- The website's page list for search engines now includes each published festival year and each published performance, and never includes drafts or archived content.
- Once a festival's street address and ZIP code are entered, they are included in the event details search engines read.

## 2026-10-09

- A separate Content Portal has been prepared for the public website, with its own sign-in, dashboard, and sign-out so content work stays separate from studio operations. Switching portals will explicitly sign the user out of the other portal, so one browser cannot use both at once. Public pages will show the active portal's dashboard and sign-out menu without revealing studio information. It will become available after the approved Content User setup is applied and its first Content Owner is created.
- Book Tickets buttons on the festival page and homepage now take visitors to the Sycamore Tickets website.
- The Malhaar name in the top header is now black with a gentle white shadow, keeping it clear over every page background.
- The Malhaar logo now appears at the top of the slide-out website menu.
- The website menu now slides in from the right as a compact panel instead of covering the whole screen.
- The final Contact section on the home page now includes direct Facebook, Instagram, and WhatsApp buttons.
- The two founders now each have their own portrait on the home and Instructors pages, rather than sharing one combined photograph.
- Every home-page section after the opening video now uses one of the supplied floral backgrounds, with different flower styles and placements as visitors move through the site.
- The home page now opens with the introduction video across the full screen. Its message sits over the video with a gentle entrance, a rose-inspired backdrop, and Malhaar's signature colour wash for a more theatrical first impression.
- The public website now uses the newly supplied Malhaar logo and approved recent dance, student, founder, and festival images instead of the old website photography.
- The home page now opens with Malhaar's supplied introduction video and has a clear Register for Classes button.
- Training now includes an adults-only Semi Classical option, alongside the three existing programs, and directs prospective students to registration.
- The Instructors page now focuses only on the two founders. Visitors can open each founder's full biography from a card instead of scrolling through it on the page.
- Performances are now shown as a photo gallery that visitors can browse at a glance, replacing the previous one-photo-at-a-time display.
- The Ananta Festival page now shows the supplied festival posters and artist video message. Ticket information has been removed until it is available.
- Support now has one clear Contact Malhaar action. The menu, footer, and contact page now include registration, WhatsApp, Facebook, and Instagram links.

## 2026-10-05

- The website's front page is now a public home page for Malhaar Dance Company instead of sending visitors straight to the staff login. Staff still sign in at the same admin address as before.
- The site now has a separate page for each part of the company: About, Training, Instructors, Performances, Malhaar Ananta Arts Festival, Press & Media, Support, and Contact. A menu button in the top corner opens a full-screen menu listing all of them, and every page ends with the same footer of links and contact details.
- The logo and menu button look the same on every page: they sit directly over the top of the page with no bar behind them, as on the home page. On phones, a soft backdrop appears behind them once a visitor scrolls down, so they stay easy to read.
- The home page is a set of short full-screen sections, one for each of those pages, each with a button leading to the full page. Dots on the right edge show which section is on screen and jump to any other.
- Moving between home page sections on a computer is animated: the current section shrinks slightly so the page shows as a frame around it, the next section slides in at that smaller size, and then it grows to fill the screen. On phones the page scrolls normally.
- The opening section shows a dancer with the photo's background removed, standing directly on the page's soft colour wash instead of inside a framed picture.
- The About page tells the founders' story and the company's vision.
- The Training page presents Bharatanatyam, Mohiniyattam, and Bollywood/Cinematic, each with a photo, its full description, and an inquiry button. It mentions the Wood Dale and Elgin locations and shows no fixed schedules.
- The Instructors page now also lists the rest of the teaching team below the two founders. The list comes straight from the Teachers section of the admin: every teacher marked active appears with their name and the dance programs they currently teach, and a teacher added or deactivated in admin shows up or disappears on the website straight away. Email addresses, phone numbers, and notes kept in admin are never shown.
- The Instructors page gives each founder's portrait, title, specializations, and full biography. Both portraits come from the old website, and the home page shows them side by side.
- The Performances page has the introduction, the kinds of performances Malhaar presents, a slideshow of twelve photos from the old website, and buttons to book a performance or propose a collaboration. The slideshow shows one photo at a time and moves on by itself every few seconds; visitors can use the arrows, the dots, or a swipe on a phone, and it pauses while they hover over it.
- Every photo from the old website now appears on the new one, apart from the old logo. Each dance form on the Training page uses the photo the old website showed beside that class.
- Everything written on the old website has been saved for reference, so nothing is lost when that site is taken down.
- The Malhaar Ananta Arts Festival has its own page for the 2026 edition with the date, time, venue, featured artists, and buttons for ticket inquiries, meeting the artists, and sponsorship. Each future year will get its own page while earlier years stay available.
- The Press & Media page introduces the section and gives the address for media inquiries; coverage will be added as it is supplied.
- The Support page explains how to get involved, with a button for each way of supporting Malhaar.
- The Contact page shows the two locations, the email address, and the inquiry form. Buttons elsewhere on the site, such as "Become a Sponsor" or "Inquire About Mohiniyattam", open the form with the matching subject already chosen.
- Each inquiry is emailed to the studio; if it cannot be delivered, the visitor is told and shown the studio email address instead.
- Every page has its own title and description for search engines, and the staff area is kept out of search results.

### Search engine improvements (2026-10-06)

- Page titles now say what each page offers and where, for example "Bharatanatyam, Mohiniyattam & Bollywood Dance Training" instead of "Training", and each page's main heading names its topic.
- Every page tells search engines its one official address, so the same page is never counted twice.
- Links to the site shared on WhatsApp, Facebook, X, or by text message now show a branded picture with the company name, a short summary, and the page title.
- Search engines are given clear facts about the company in a form they can read directly: its name, the two locations, the founders, the three training programs, and the Malhaar Ananta Arts Festival with its date, venue, and artists.
- The staff area and the registration form are marked so they never appear in search results.
- The "page not found" screen now offers visitors a way back to the home page and the contact page.
- The site uses the new Malhaar Dance Company logo and name throughout, shows locations as Wood Dale and Elgin, Illinois with no street address, and uses photos carried over from the old website for now.

## 2026-10-12

- Registration now completes safely when the email service is slow or unavailable instead of remaining stuck on “Submitting.”
- Final regression checks strengthened automatic cleanup so temporary acceptance-test records can be removed reliably after an interrupted run.

## 2026-10-11

- Student profiles and payment month choices now include the complete monthly history instead of stopping after a fixed number of months.
- Changing a class-month from no fee to a positive fee now also updates affected family bills that did not previously contain a line for that class.
- Monthly Class Counts now shows separately recorded extra rehearsals apart from regular classes and displays their combined total, preventing the same rehearsal from being counted twice.
- Monthly bill generation now skips unchanged existing bills, repairs inactive-class charges when needed, and safely creates only missing bills while retrying temporary database conflicts.

## 2026-10-09

- Student profiles now show a month-by-month billing ledger with the amount due, amount paid, remaining balance, and status for each month.
- Recording a payment now clearly identifies its billing month and lets staff choose a full remaining payment or a partial payment.
- Class Monthly Fees shows active classes by default, with an option to review all historical classes when needed.
- Deactivating a class now stops billing from the current month while preserving its earlier billing history.
- Existing unpaid bills are automatically corrected when an inactive class should no longer be charged, including bills whose previous total was zero.
- Seasonal fees can be repaired into their correct earlier month without a mistaken later charge blocking the correction.
- Added Monthly Class Counts, where teachers can record the number of classes actually held and add notes without directly changing parent bills.
- Teacher-reported counts remain pending until staff explicitly applies them from Class Monthly Fees; affected unpaid bills then recalculate automatically, while paid bills remain protected for review.
- Payment notes are now visible on the bill detail page to make month-specific payment history easier to understand.

## 2026-09-20

- Class-fee overrides now immediately update every affected unpaid bill, while paid bills remain protected and appear in the billing review queue.
- The manual billing-review page now loads its review filter correctly and shows a clear error instead of an empty list if billing records cannot be loaded.

- The notification bell now shows paid bills requiring manual review and current-month class fees awaiting finalization, so billing exceptions cannot remain hidden.
- When a paid bill is protected from automatic recalculation, Billing shows the exact reason and guides staff to adjust it or mark it reviewed when no adjustment is needed.
- Billing has a dedicated manual-review view across all months, and saving an adjustment automatically clears the related review alert.

## 2026-09-19

- Billing-impacting changes now automatically refresh affected unpaid bills after class-fee edits, no-class months, class or student breaks, enrollment date and status changes, extra rehearsals, registration approval, and First Class Date corrections. Bills with payments remain protected, and changed class-fee months require staff finalization again before parent notices.
- Added each class's First Class Date to the Classes list so staff can verify when billing begins without opening the class; corrected Bharatanatyam Beginner Elgin's saved September class fee to two sessions and $40.
- Classes now have an editable First Class Date. Billing excludes earlier months, counts only scheduled sessions from that date in the first month, and prevents a student’s first billable date from preceding the class itself.
- Existing classes inherit their earliest enrollment date as the first class date, while unused fee rows from earlier months are removed so new classes do not show misleading historical fees.
- The compact enrollment Actions menu now includes clear icons for every option, making each action faster to recognize.
- Enrollment rows now use one compact Actions menu for billing pauses, date correction, ending, re-enrollment, and accidental removal, making the table easier to scan.
- Modal titles now keep clear space around the close button, so longer headings wrap cleanly instead of appearing underneath the icon.
- Classes can now have summer-break or inactive month ranges scheduled in advance, so automatic billing excludes those months and resumes afterward without ending the class.
- Staff can add each additional rehearsal or performance session separately from the class profile before or after billing, with its date, per-session or hourly quantity, rate, calculated charge, and notes.
- Extra-session charges apply only to students whose enrollment includes the session date, and a seasonal program's one-time fee is not charged again when later rehearsals are added.
- The Enrollments page now has a Remove option for accidental enrollments. Connected unpaid bills are recalculated automatically, while enrollments connected to payments remain protected.
- Families can store multiple parents or guardians, while one contact is selected as the primary billing contact used by the existing notification workflow.
- Staff can combine a duplicate family into the correct existing family, preserving guardian contacts and registration history, moving all students, recalculating unpaid sibling discounts, and removing the empty duplicate.

## 2026-09-18

- Staff can mark an individual class as having no classes for a selected month, setting that class-month to zero sessions and $0 without deactivating the ongoing class.
- An enrollment can now be paused for one or more complete billing months while the student remains enrolled; billing resumes automatically after the selected end month.
- A paused student is excluded from class tuition and sibling-discount qualification only during the paused months.
- Class Monthly Fees now explains how to enter extra rehearsals and includes a session-count × rate calculator, while still allowing an exact one-month fee for hourly or differently priced rehearsals.
- Staff can recalculate every unpaid bill affected by a class-month change in one action, while bills with recorded payments remain protected.
- The individual bill adjustment form now clearly explains how to apply a one-student, one-month tuition exception without changing their ongoing enrollment.

## 2026-09-17

- Enrollment start and end boundaries are now stored as calendar dates without a time or timezone, preventing a browser or server location from changing which sessions are billed.
- Registration approval, manual enrollment, and enrollment correction now use a clearly identified First Billable Date. Guidance explains that sessions before it are excluded and sessions on or after it are billed.
- Existing enrollment timestamps are converted once to their previously displayed studio calendar dates, allowing affected September bills to calculate the first class correctly after recalculation.
- Enrollment dates now display consistently in enrollment lists, student profiles, class profiles, rosters, and the date-correction form.

## 2026-09-15

- Student and family profiles now include a permanent delete option for administrators. To prevent accidental removal, the exact name must be entered before deletion; deleting a family also clearly warns that all connected students and history will be removed.
- Staff can now enter the student's actual class start date when adding an enrollment and correct it later from the Enrollments page, so late data entry still produces accurate mid-month billing.
- Enrollment date correction explains when to recalculate an affected unpaid bill and when to use a billing adjustment because payments already exist.

## 2026-09-11

- Registration Policies in Settings now provides a guided three-step editing experience, formatting help, clearer version information, and explicit explanations of previews, publishing, and restoring defaults.
- The registration form's policy area now appears as a polished Review & Consent step, with easier-to-scan policy cards and a clearly separated consent panel explaining which choice is required and which is optional.
- Parents now see the Regular Class Guide directly before the required studio-policy agreement on the registration form, beside it on larger screens and above it on smaller screens.
- Owners can edit the registration policy title, full policy text, and required agreement wording from a new Registration Policies section in Settings, with a live parent preview and an option to restore the supplied guide.
- Every new registration preserves the exact policy version and wording accepted by the parent, along with the agreement date and time, which staff can review later even after policies change.

## 2026-09-10

- Due Date & Payment Reminders now includes information icons explaining that bills are generated automatically on the first day of each month, how the due day is applied, and when the one-time overdue reminder is sent.
- Every staff notification switch in Settings now has an information icon explaining what triggers the alert, who it informs, and what the notification is for before the admin turns it on or off.
- Enrollment finalization now includes an enabled-by-default option to send the parent confirmation email immediately, with an information tooltip explaining that staff can turn it off and send later. If email delivery fails, the enrollment remains finalized and staff is guided to retry from Processed registrations.
- Registration review now has a searchable family picker that loads active families in small batches as staff scroll, keeping the review window fast even with thousands of family records.
- The Students list now shows both the student's original Joined Date and their automatically calculated Time with Malhaar; joining dates are kept consistent across time zones.
- Added a dedicated Dance Programs section where staff can manage parent-facing programs such as Bollywood and Bharatanatyam once, without creating duplicate program entries for every level.
- Every class now belongs to a Dance Program while keeping its own level, batch name, schedule, teacher, and fee, so different levels can use the same fee today and different fees in the future.
- The registration form now shows active Dance Programs that have an available class, and registration review only offers classes within the program selected by the parent.
- Existing class and registration dance-style information has been preserved and converted into the new Dance Programs structure.
- Student profiles and the Students list now automatically show each student's time with Malhaar in completed years and months, calculated from the original joining date.
- Staff can set or correct the original joining date when adding or editing a student, and CSV student imports/exports now include it.

## 2026-09-09

- The public registration form now asks parents only for a dance style or program; staff chooses the final level, batch, and class after evaluating the student.
- Registration review now includes the active-class assignment and clearly explains that finalizing creates the enrollment without emailing the parent.
- Enrollment confirmation is now a separate staff-controlled email action after finalization, and the registration list shows when it was sent.
- The enrollment-confirmation email no longer says that a monthly fee notice will be sent after billing is generated.

## 2026-09-08

- Tooltips now appear when hovering over icon-only buttons, table action buttons, and toolbar buttons across the admin — including the close button on pop-ups and side panels, the notification bell, and the Export/Import CSV buttons. Buttons that hide their label on smaller screens also show the tooltip at all sizes.

## 2026-09-08

- Registration review now lets staff link a child to an existing family when siblings use different parent contact details, with a matching preview before approval.
- The user manual now explains WhatsApp messaging through Open in WhatsApp (wa.me), sending the prepared message, and marking it sent.
- Admin pages now fit beside the sidebar without making the whole page scroll sideways; wide tables still scroll within their own area.
- The fee notification window no longer shows a direct WhatsApp send button while studio WhatsApp integration setup is unavailable. Staff can still open WhatsApp with the message prepared for manual sending.
- Settings now has a dedicated Notifications tab, with staff alerts grouped into Registration, Billing & Payments, Parent Communication, and System alerts. Billing Settings now contains only billing rules and payment timing.
- The Save Billing Alert button now stays visible while scrolling through the billing notification settings.
- **Monthly billing-ready email** — Billing Settings now lets you choose which staff email receives an alert after the automatic monthly billing run. The alert is on by default, can be turned off, and reminds staff to review and finalize class fees before notifying parents.
- **Parent notification confirmations** — Billing Settings can also email staff a checkmarked confirmation after a family fee notice is sent or manually marked as sent, showing the family, billing month, and delivery method. This confirmation is on by default and can be turned off.
- **Complete admin alert controls** — The same Billing Settings card now offers separate switches for new registrations, recorded payments, credits, automatic billing failures, failed parent notices, failed payment reminders, and class fees that still need finalization. Each alert goes only to the configured staff address, and every category can be turned off independently.

## 2026-09-08

- A client user manual is now available as a PDF, with page screenshots, step-by-step instructions, billing examples, troubleshooting, and printable checklists.
- Opening admin with an outdated or disabled sign-in now returns you to the login page instead of showing an error or getting stuck redirecting.

## 2026-09-07

- Admin operations now check that the user is signed in and still has access, and reject invalid submitted values.
- Recalculating an older bill keeps classes that the student attended during that month, even if the enrollment has since ended.
- Adding a student to the same active class twice is blocked, and monthly bills charge each class only once.
- Payment reminders show the remaining balance after partial payments; failed reminders can retry, with a manual reminder button for older failures.
- Overpaid bills now offer Record Refund to track money returned and update collected income on the refund date.
- Family matching now handles phone formatting and email capitalization, and flags conflicting family matches for review.
- Family notifications can now send through the studio's WhatsApp account once its credentials and approved templates are ready; scheduled sending can be enabled after setup.

- **New Teachers section** — Added a Teachers page to the admin sidebar. You can now keep a proper list of instructors with their contact info, and each teacher's page shows every class they teach and how many students are currently enrolled in each. Adding or editing a class now lets you pick the teacher from a dropdown instead of typing their name — this keeps one teacher's name consistent everywhere instead of it being typed slightly differently on different classes.

## 2026-09-05

- **Studio settings expanded** — The Settings page now lets you manage discount percentages, outbound email setup, and WhatsApp connection details yourself, without needing a developer to change any files.
- **Settings page reorganized into tabs** — Settings is now split into clear tabs (Appearance, Billing, Integrations, Email Templates) so related options are grouped together instead of one long page.
- **Theme color picker simplified** — Instead of picking three separate colors, you now choose from a set of ready-made color themes from a single dropdown.
- **Font size setting fixed** — Changing the app's font size in Settings now actually takes effect (previously it didn't visibly change anything).
- **Settings save button reliability fix** — Fixed an issue where re-selecting a value you'd previously saved could leave the Save button stuck disabled, making it look like the change wasn't accepted.
- **Automatic monthly billing** — Monthly student bills are now generated automatically at the start of each month, in addition to the existing manual "Generate Bills" button.
- **Automatic payment reminders** — Families with an unpaid or partially paid bill now automatically receive a one-time reminder email after their bill's due date passes; the due date and reminder timing are configurable in Settings.
- **Customizable email templates** — Added an Email Templates section in Settings where you can edit the wording of the four automatic emails (registration received, enrollment confirmed, monthly fee notice, and payment reminder). Every email keeps a consistent branded look — a colored header with your logo and a footer — while the message text itself is fully editable, with a "reset to default" option if you want to undo your changes. Pick which email to edit from a dropdown.
- **Stronger protection for sensitive settings** — Your email password and WhatsApp access token are now stored encrypted for extra security.
- **Notification bell in the header** — Added a bell icon at the top of the admin app with a badge showing how many things need your attention (pending registration requests, bills that haven't been sent to families yet, and recent failed email sends). Click it to see the breakdown and jump straight to the right page.
- **Fixed a crash when reviewing a registration request** — Opening a pending registration request that had a requested class attached could fail to load. Fixed.

## 2026-09-04

- **Families management** — Added the Families section to the admin sidebar. You can now view all families in a searchable list, create new families with parent/guardian details, view family profiles with linked students, edit family information, and activate or deactivate families.
- **Students management** — Added the Students section. You can now view all students across families, create new student profiles with date of birth and gender, view student details including active enrollments and recent billing history, edit student information, and activate or deactivate students.
- **Classes management** — Added the Classes section. You can now set up dance classes with style, level, teacher, schedule, and pricing (regular per-session or seasonal flat fee), view class details with enrolled students and monthly fee history, edit class information, and activate or deactivate classes.
- **Class roster view** — Added a dedicated roster page for each class showing all currently enrolled students with family and contact details.
- **Enrollments management** — Added the Enrollments section where you can view all enrollments, create new enrollments linking students to classes, and end active enrollments.
- **Error and not-found pages** — Added branded error and page-not-found screens that match the admin design.
