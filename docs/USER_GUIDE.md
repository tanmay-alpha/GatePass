# GatePass user guide

This guide is for event organizers, the managers who help them, and door staff. You do not need any technical knowledge to follow it. Button and field names are written in **bold**, exactly as they appear on screen.

## 1. What GatePass does

GatePass gives each guest a pass with a QR code. At the door, staff scan the QR code with a phone.

- Each pass works **once**. A second scan of the same pass is refused.
- Only door devices that you have set up for the event can check people in. A random phone cannot.
- You can see who has come in, at which gate, while the event runs.
- The server decides every scan. If the phone cannot reach the server, nobody is admitted.

## 2. Who uses it

| Person | What they use | What they do |
| --- | --- | --- |
| Organizer (event owner) | The admin site, with their own account | Creates the event, invites managers, opens and closes the event, exports data. |
| Event manager | The admin site, with their own account | Issues passes, sets up gates, admission policies and door devices, watches the dashboard. |
| Door staff | The scanner at `/scan`, on a phone or tablet | Scan passes and follow what the screen says. Door staff do not need an account. |
| Attendee | Their pass link | Opens the link and shows the QR code at the door. |

## 3. The demo environment

If you see this banner, you are on a demo server:

> **Demo environment** — data is erased whenever the server restarts. Do not use for a real event.

On the public demo (https://gatepass-sandy.vercel.app):

- All data, including accounts, is erased when the server restarts or is updated.
- The server goes to sleep after a period with no use. The next request can take up to a minute; the app shows "Waking up the server… this can take up to a minute on the free demo." while it waits.

Do not run a real event on the demo. You can close the banner with the **×** button; it comes back in a new browser tab.

## 4. Your account

### Create an account

1. Open the GatePass address in your browser. The front page explains what GatePass does, with **Sign in to GatePass** beside it (below it on a phone). **How it works** at the top opens a short guide.
2. Click **Create an account**.
3. Enter **Your name**, **Email** and a **Password** of at least 10 characters. A short sentence is easy to remember.
4. Click **Create account**.

![Front page with sign-in and the demo banner](screenshots/guide/01-sign-in.png)

![Create your organizer account](screenshots/guide/02-create-account.png)

If the front page says accounts are by invitation, this server does not allow self-registration. Ask your GatePass administrator for an invitation link.

On the free demo the server may be asleep. The front page appears straight away and says "Waking up the server…"; you can type your email and password while you wait.

### Explore a sample event

New accounts see **Welcome to GatePass**. Choose **Explore a sample event** (later: **Sample event** on **Your events**, or the button in **How it works**). GatePass creates "Sample: Harbour Lights Festival", an event that opened two hours ago, with 48 guests, a main entrance and a VIP side door, a VIP group, and the last 90 minutes of check-ins on the dashboard.

The **Try the door scanner** panel above the tabs lets you play the door phone on the same computer:

1. Click **Open the door scanner**. A new tab is set up as a door device at the main entrance. The link works once.
2. In that tab, type a reference from the panel into **Pass link or code** and press **Check**. Each reference shows a different result: **Admit** (and **Already used** if you check it again), **Denied – Wrong gate** and **Denied – Revoked**.
3. Switch back to the dashboard: your scans appear in the live feed within a few seconds.

![Sample event with the Try the door scanner panel](screenshots/guide/01b-sample-event.png)

If you reload the page or close the scanner tab, the panel tells you how to make a new setup link in **Access**. Hide the panel with **×**. The sample is a normal event: archive it in **Settings** when you are done.

### Accept an invitation

An invitation is a one-time link for one email address. GatePass does not send emails; the person who invited you sends you the link.

1. Open the link. The page shows what you are invited to, for example **Join City Tech Meetup** as an **Event manager**, and when the link expires.
2. If you do not have an account yet, enter **Your name** and **Choose a password**, then click **Create account and accept**.
3. If you already have an account with that email, sign in on the same page and click **Sign in and accept**.

![Accepting an invitation to manage an event](screenshots/guide/03-accept-invitation.png)

Invitation links expire after 7 days and work once. If the page says the link is no longer valid, ask for a new one.

### Signing in, passwords and sessions

- Sign in with your email and password. After several wrong passwords, sign-in is paused for a while ("Too many attempts").
- To change your password, open the menu with your name (top right) and choose **Change password**. Your other devices are signed out.
- Forgot your password? When the server can send email, click **Forgot your password?** on the sign-in screen and GatePass emails you a one-time reset link. Otherwise ask your GatePass administrator for a reset link. A reset link works once, for one hour.
- You stay signed in for up to 7 days, or until 24 hours pass without using GatePass. Then you sign in again.

## 5. Create an event

After signing in you see **Your events**: one card per event with its status, dates, venue and how many pass holders have checked in. Events whose setup is not finished are marked **Setup not finished**. Click a card (or an event in the left column) to open it. On a phone the left column becomes an event picker at the top.

Click **New event** (on **Your events**, or the **+** next to **Events** in the left column) and fill in:

- **Name** – for example "City Tech Meetup".
- **Venue (optional)**.
- **Time zone** – the zone of the venue. **Starts** and **Ends** are times on a clock in this zone. Attendees, door staff and the dashboard all see times in this zone, labelled (for example "IST"), even if their own device is set to another zone.
- **Starts** and **Ends** – passes are accepted only between these times.
- **Event capacity (optional)** – the most people admitted across every gate and policy, for example the venue limit. Leave it empty for no limit. When it is reached, every further scan is refused with "The event is full".
- **Start as** – **Draft** or **Active**.
  - **Draft**: set up gates, passes and devices first. Scanners refuse every pass until you open the event.
  - **Active**: scanners admit valid passes as soon as the event window starts.

Passes expire when the event ends, unless you set another expiry when you issue them. If you later move the event's end, passes that use the default expiry move with it; passes on a late-entry policy that closes after the event end expire when that policy closes.

Click **Create event**. If something is missing or wrong (for example, the end is before the start), the form says what to fix.

![New event form](screenshots/guide/04-new-event.png)

## 6. The setup checklist

A new event shows **Set up this event**, with how many steps are done and which one is next. Work from the top.

1. **Create event** – done when the event exists.
2. **Add gates** (optional) – one per entrance. Skip if you have a single door.
3. **Configure admission** (optional) – limit some passes to a time slot, gate or capacity. Skip for general admission.
4. **Issue passes** – add attendees and share each pass link.
5. **Set up a scanner** – add a door device, then open its one-time setup link on that phone.
6. **Open the event (set Active)** – scanners refuse every pass while the event is a draft.
7. **Begin entry** – scan the first pass at the door and watch progress on **Operations**.

Each step has a button that takes you to the right place. Optional steps have **Skip**; **Undo skip** brings them back. **Hide steps** folds the list and **Show steps** opens it again. When folded, **Continue** goes to the next step.

![Setup checklist on a new draft event](screenshots/guide/05-setup-checklist.png)

When the event is Active, has passes and at least one door device has opened its setup link, the checklist changes to **Ready for doors**. Adding a device is not enough: until a phone opens the link, the **Set up a scanner** step stays open. After the first scan the checklist disappears.

## 7. Gates and admission policies

Open the **Access** tab.

A **gate** is an entrance, such as "North gate". Type a name and click **Add gate**. Use the pencil to rename a gate and the bin to delete it. A gate can only be deleted if no device, policy or past check-in uses it.

An **admission policy** is a group of passes with its own rules. Click **New policy** and set:

- **Name** – for example "VIP" or "Early entry".
- **Entry opens** and **Entry closes** – when these passes may enter. Empty means the event start and end.
- **Capacity** – the most people in this group who may enter. Empty means no limit.
- **Allowed gates** – which gates they may use. None selected means any gate.

Click **Create policy**.

![New admission policy](screenshots/guide/06-new-policy.png)

A pass with **no policy** can enter at any gate, at any time while the event runs. A policy can only be deleted if no pass and no past check-in uses it.

![Gates, policies and scanner devices on the Access tab](screenshots/guide/07-access-gates-policies.png)

## 8. Issue passes

Open the **Passes** tab.

### Issue passes by hand

Under **Issue passes**, choose:

- **Named attendees** – one per line, as `Name, email`. Email is optional. Put quotes around names that contain a comma. Up to 500 lines at a time.
- **Unnamed batch** – a **Number of passes** from 1 to 500.

You can pick an **Admission policy** and an **Expires** time (empty means the event end). Click **Issue passes** (the button shows how many, for example **Issue 3 passes**).

**Important:** the pass codes are shown **only once**, right after you create them. GatePass keeps only a fingerprint of each pass, not the link. Save them straight away:

- **Link** copies one pass link.
- **PNG** downloads one QR image.
- **CSV of links** downloads every link, with its reference, as a spreadsheet.
- **Print passes** prints them (see section 9).

If you lose a pass link, use **Reissue** (see "Find and manage passes" below). The old code then stops working.

![Passes ready to download, print or send](screenshots/guide/08-issue-passes.png)

### Import a CSV file

1. Click **Import CSV**.
2. Choose a **CSV file**, or paste rows into **Or paste rows**. A header row such as `Name,Email` (or `First name,Last name,Email`) tells GatePass which column is which. Without a header, the first column is the name and the second the email. Up to 2,000 rows and 2 MB per file.
3. Optionally choose an **Admission policy** and **Expires** time.
4. Click **Preview import**. Nothing is issued yet.
5. **Check the import** shows how many passes will be issued, the first rows as GatePass read them, and every skipped row with its reason:
   - **Already has a pass** – that email already has a pass for this event that is not revoked.
   - **Duplicate in file** – the same email appears earlier in the file.
   - **Invalid email**, **Too long** or **Empty row**.
6. Click **Issue N passes** to confirm, or **Back** to change the rows.

![Import preview with skipped rows](screenshots/guide/09-import-preview.png)

After the import, the new passes are shown once, the same as passes issued by hand.

### Send passes to attendees

You can send each link yourself, by email, chat or text message, or hand out printed passes. The attendee opens the link and shows the QR code at the door.

When the server has email set up, GatePass can also email the passes for you:

- In **Issue passes** (named attendees) or on the import check screen, tick **Email each attendee their pass**. Attendees without an email address get no email. If the box is greyed out, the server operator still has to enable pass emails.
- Right after issuing, **Email these passes** on the issued passes card sends the links still on screen.
- Emails go out in the background, a few a second. The **Pass emails** card under the pass list shows each one: **Queued**, **Retrying** (the email service did not answer; GatePass tries again with the same request, so nobody gets it twice), **Accepted by provider**, **Failed** with the reason, or **Cancelled**. "Accepted by provider" means the email service took the message; it does not prove that it reached the inbox.
- **Cancel** stops an email that is still waiting. **Retry now** tries a waiting email again at once.
- **Send again** (for a failed, cancelled or already sent email) needs a new link: the pass is reissued and its current QR code stops working, including printed or forwarded copies. GatePass asks before doing this.
- An email still waiting is cancelled automatically when its pass is reissued, revoked, used at the door or expires.
- One address gets at most 10 pass emails a day.

The pass page shows whether the pass is valid, the attendee's name, the event, the times in the event's time zone, the venue with a **Get directions** link (a map search for the venue text; it opens in a new tab), what the pass allows (for example "General admission"), the QR code and an 8-character **Reference (for manual entry at the door)**. Opening the page does not check anyone in. Printing the page gives a single, black-and-white pass.

![Attendee pass page](screenshots/guide/21-attendee-pass.png)

### Find and manage passes

The list shows every pass with its status (**Active**, **Redeemed**, **Revoked**, **Expired**), policy, expiry and check-in time. Search by name, email or pass ID, and filter by status or policy. The list shows 50 passes per page; use **Previous** and **Next**.

![Pass list](screenshots/guide/10-passes-list.png)

Actions on a pass (icons at the end of the row; on a phone each pass is a compact card and the actions are labelled buttons under it):

- **Change policy** – moves the pass to another group, for example from no policy to VIP. The QR code stays the same.
- **Reissue** – for a lost pass. You get a new code and link, shown once. The old code stops working immediately.
- **Revoke** – cancels the pass. It is refused at the door. This cannot be undone; issue a new pass if it was a mistake.

To revoke many passes, tick them and click **Revoke selected**. Passes that were already used or revoked are skipped.

Owners can also click **Export attendance CSV**.

## 9. Print passes

Right after issuing or importing, click **Print passes** on the "passes ready" card. GatePass prepares one cut-out pass per attendee and opens your browser's print dialog. Each printed pass has the QR code, the attendee's name, the event, the time, the venue and the reference ("Ref"), which door staff can type in if the QR code will not scan.

![Printed pass sheet](screenshots/guide/11-print-sheet.png)

Printing is limited to 500 passes at a time; for larger batches use the CSV of links. You can only print while the codes are still on screen. To print a pass later, **Reissue** it first.

## 10. Set up door devices (scanners)

Each door phone or tablet gets its own key, which only works for this event. The key reaches the device through a one-time setup link, so it never has to be copied by hand.

1. In the **Access** tab, under **Scanner devices**, enter a **Device label** (for example "North phone 1") and choose its **Gate** (or **Any gate**).
2. Click **Add device**. A setup card appears with a QR code and a **Setup link**.
3. On the door device, scan the setup QR code with the camera, or open the setup link. The link works once, on one device, and expires after an hour. The device then remembers its key; staff only do this once per device.
4. Click **Done**. The setup link is shown only on this card; the card closes by itself once the device has opened the link.

![Scanner setup card](screenshots/guide/12-scanner-setup.png)

Until a device has opened its link, the device table shows **Waiting for device**; if the hour passes first it shows **Setup link expired** – click **New setup link** to get another one.

- **Rotate key** – use this if a device may be compromised. Its current key stops working immediately and you get a new one-time setup link to open on the device. History and gate stay the same.
- **Revoke** – use this if a device is lost or stolen. It can no longer scan. Its past scans stay in the history. To use it again, add it as a new device.

The device table shows when each device was **Last used**.

### Open the event

When gates, passes and devices are ready, open the **Settings** tab and click **Open the event**, then confirm. Only the owner can do this. The checklist then shows **Ready for doors**, provided at least one door device has opened its setup link.

![Ready for doors](screenshots/guide/13-ready-for-doors.png)

## 11. Scanning at the door

### The scanner screen

The top of the screen shows the event name, the device label, the gate (for example **Gate: North gate**), the event's local time and the connection (**Online**, **Slow connection** or **Offline**). The icons on the right switch the sound, camera and flashlight (when the device has one) and sign the device out.

1. Tap **Tap to start scanning**. This turns on the camera and the sound for results.
2. Point the camera at the attendee's QR code.
3. Read the result and do what it says.

If the camera does not work, type the 8-character reference from the pass (or paste the pass link) into **Pass link or code** and tap **Check**.

![Scanner ready, with a reference typed in](screenshots/guide/14-scanner-ready.png)

The camera only works on a secure (HTTPS) address. If the event is not Active, the scanner shows a warning that every pass will be refused.

### Results

The result covers the whole screen. Colour, icon and headline all differ, so staff do not have to rely on colour alone. **Scan next** (or a tap anywhere) returns to scanning. The **Recent** list keeps the last 15 results.

| Headline | Reason and detail | What staff should do |
| --- | --- | --- |
| **Admit** | Let them in. | Let the person in. |
| **Already used** | First used at (time) at (gate). | **Do not admit.** The pass was used before. Ask for ID or call the organizer. |
| **Denied** | Revoked – This pass was revoked by the organizer. | Do not admit. Send them to the organizer. |
| **Denied** | Expired – This pass has expired. | Do not admit. |
| **Denied** | Invalid – Not a valid pass for this event. | Do not admit. It may be for another event, or fake. |
| **Denied** | Event closed – Check-in for this event is closed. | Do not admit. The event is a draft, ended or archived. |
| **Denied** | Too early – Entry opens at (time). | Ask them to come back at that time. |
| **Denied** | Too late – Entry closed at (time). | Do not admit. Their time slot is over. |
| **Denied** | Wrong gate – Use gate: (gate name). | Send them to the right gate. |
| **Denied** | Capacity full – (group) is full, or The event is full. | Do not admit. The limit has been reached. |
| **Not verified** | No response or no connection from the server. | **Do not admit.** Tap **Retry verification**. |

![Admit](screenshots/guide/15-scan-admit.png)

![Already used](screenshots/guide/16-scan-already-used.png)

![Denied – wrong gate](screenshots/guide/17-scan-denied-wrong-gate.png)

If staff scan too fast they may see "Too many scans, wait a moment". Pause and try again.

### Not verified, and retrying after reconnecting

**Not verified** means the phone did not get an answer from the server. The server may or may not have checked the pass. Never admit on **Not verified**.

Tap **Retry verification** when the connection is back. The phone sends the same check again, so the server cannot count the pass twice:

- If the server had already admitted the pass, the result is **Admit** with **Confirmed after reconnect**. Let the person in; this is not a second use.
- Otherwise the result is the normal answer for that pass.

![Not verified, with Retry verification](screenshots/guide/18-scan-not-verified.png)

![Admit, confirmed after reconnect](screenshots/guide/19-scan-confirmed-after-reconnect.png)

If the check takes longer than usual, the scanner shows "Checking… slow connection". After 12 seconds with no answer it shows **Not verified**.

### Offline means do not admit

When the device loses its internet connection, a red banner says "Scanning paused — offline. Do not admit anyone until the connection returns." Scanning and the **Check** button stop until the connection returns.

![Scanner offline](screenshots/guide/20-scanner-offline.png)

GatePass has no offline mode. Nobody can be admitted while the server cannot be reached. For a real event, plan a fallback with the organizer, for example a printed guest list at each door.

### After entry

Opening a pass link never checks anyone in; only a scan from a set-up device does. After entry, the attendee's pass page says "Already used" with the check-in time, and no longer shows the QR code.

![Attendee pass after entry](screenshots/guide/22-attendee-pass-used.png)

## 12. Team: owners and managers

Open the **Team** tab. Each event has one **Owner** (the person who created it) and any number of **Managers**.

To invite a manager:

1. Enter the **Manager email** and click **Create invitation**.
2. Copy the **Invitation link** and send it to that person yourself. No email is sent. The link is shown only once, works once, only for that email address, and expires after 7 days.
3. The **Invitations** list shows each invitation as **Pending**, **Accepted**, **Revoked** or **Expired**. You can **Revoke** a pending invitation.

![Invitation link for a new manager](screenshots/guide/23-invite-manager.png)

When the manager accepts, they appear in the team list. The owner can:

- **Remove** a manager. They lose access to this event immediately. Their past actions stay in the audit log. If they set up door devices, those device keys are revoked too, and so are invitation links for this event that they created or still hold.
- **Make owner** – hands the event to that manager. You become a manager and cannot undo this yourself.

![Team tab with an owner and a manager](screenshots/guide/24-team.png)

### What each role can do

| Action | Owner | Manager |
| --- | --- | --- |
| See the event, dashboard, passes and audit log | Yes | Yes |
| Edit event details, pass design, gates and policies | Yes | Yes |
| Issue, import, reissue, revoke passes; change a pass's policy | Yes | Yes |
| Add, rotate and revoke door devices | Yes | Yes |
| Clone the event (you become owner of the copy) | Yes | Yes |
| Open, end, archive or reopen the event | Yes | No |
| Invite and remove managers; transfer ownership | Yes | No |
| Download CSV exports | Yes | No |

Platform admins (people who manage accounts on the server) do not see events unless they are on the event's team.

## 13. Operations dashboard and exports

The **Operations** tab shows the event live. It refreshes by itself while the tab is open.

![Operations dashboard](screenshots/guide/25-operations.png)

- **Admitted / issued**, **Turnout**, **Capacity left** and **Denied scans**.
- **Passes** – how many passes are Active (valid, not used yet), Redeemed, Revoked and Expired, and the **Event capacity** bar.
- **Scanner devices** – each device with its gate and when it was last seen: **Recent**, **Idle** (no request for 10 minutes), **Never used** or **Revoked**. An idle device at an open door may have lost its connection or been closed.
- **Alerts** – see below.
- **Scans per 15 min** – admitted and denied scans over time, with the **Outcomes** breakdown.
- **Admissions by gate** – admitted and denied at each gate, and the last scan time.
- **Policy capacity** – how full each admission policy is, and whether it is **Upcoming**, **Open**, **Full** or **Closed**.
- **Live scan feed** – the latest scans from every device, newest first.

### Alerts

| Alert | When it appears | What to do |
| --- | --- | --- |
| **Pass shown again** | A pass was presented again 2 or more times after entry. Someone may be sharing a screenshot. | Tell door staff to check ID for that name. |
| **Multiple gates** | The same pass was scanned at different gates. | Check whether the pass was copied. |
| **Many invalid codes** | One device saw 5 or more invalid codes within 10 minutes. Someone may be trying fake codes, or a printout is damaged. | Check that door and the passes being shown there. |
| **Near capacity** | An admission policy is at 90% or more of its capacity. | Raise the capacity if you have room, or warn the door. |

### Exports

Owners see **Export CSV:** with **Attendance CSV**, **Scans CSV** and **Audit log CSV**. The files open in any spreadsheet program. Managers do not see exports.

## 14. Audit log

The **Audit log** tab lists every change to the event and who made it, newest first: events created or updated, status changes, passes issued, imported, revoked or reissued, policy changes, devices added, rotated or revoked, gates, team changes and invitations. Search by person, name or ID, or filter by type of action. **Load older** shows earlier entries.

![Audit log](screenshots/guide/26-audit-log.png)

## 15. Event lifecycle: end, archive, reopen, clone

Open the **Settings** tab. **Event status** shows where the event is. Only an **Active** event admits anyone.

| Status | What it means | Moves available (owner only) |
| --- | --- | --- |
| **Draft** | Being set up. Scanners refuse every pass. | **Open the event**, **Archive** |
| **Active** | Doors open. Scanners admit valid passes inside the event and policy windows. | **End the event**, **Archive** |
| **Ended** | Closed. Scanners refuse every pass; no new passes can be issued. | **Reopen the event**, **Archive** |
| **Archived** | Read-only history. Nothing can be changed and no one is admitted. Scans, passes and the audit log stay available. | **Restore as ended** |

Each move asks you to confirm.

**Event details** lets you change the name, venue, time zone, times and capacity. Capacity cannot be set lower than the number of people already admitted.

**Clone event** creates a new draft with the same venue, time zone, capacity, pass design, gates and policies. Policy times move with the new start. Passes, devices and the team are not copied. Enter a **New event name**, **New start** and **New end**, then click **Clone event**.

![Settings: status, details and clone](screenshots/guide/27-settings-lifecycle.png)

The **Pass design** tab changes the look of the QR code (colours, templates, logo). Every design is checked with the same decoder the scanner uses before you can save it. It applies to passes issued or reissued after saving.

## 16. Troubleshooting

| Problem | What to do |
| --- | --- |
| "Waking up the server…" | Wait up to a minute (demo only). |
| "Too many attempts" when signing in | Wait the time shown, then try again. Ask your administrator for a reset link if you forgot your password. |
| "Your session has ended" | Sign in again. Sessions end after 7 days, or after 24 hours without use. |
| Invitation or reset link "no longer valid" | It expired, was revoked or was already used. Ask for a new one. |
| Every scan says Denied – Event closed | The event is a draft, ended or archived. The owner opens it in **Settings**. |
| Scans say Too early or Too late | Check the event times and the policy's **Entry opens** / **Entry closes** in the event's time zone. |
| Scans say Wrong gate | The pass's policy does not allow this device's gate. Send the guest to the gate shown, or change the pass's policy. |
| A group fills up too early | Raise the policy's **Capacity** on the **Access** tab, or the event capacity in **Settings**. |
| A guest lost their pass | Find them on the **Passes** tab and **Reissue**. Send the new link. |
| The scanner says the key is not valid or the device was revoked | Ask the organizer for a new setup link (add the device again, or **Rotate key**). |
| The camera does not start | Allow camera access in the browser, use **Retry camera**, or type the reference with **Pass link or code**. The scanner must be on an HTTPS address. |
| **Not verified** or offline | Do not admit. Restore the connection, then **Retry verification**. |
| A device shows **Idle** on the dashboard | Check the device at that gate: it may be offline, asleep or closed. |
| Need to change something on an archived event | The owner clicks **Restore as ended** in **Settings**. |

## 17. Current limitations

- **Demo data resets.** On the demo server, all data is erased when the server restarts or is updated.
- **Email is optional.** Without an email provider on the server, GatePass does not send passes, invitations or reset links; you send them yourself. With one, delivery to the inbox is never confirmed.
- **No offline scanning.** Door devices need an internet connection. Plan a fallback for real events.
- **Pass links show the name.** Anyone who has a pass link can see the attendee's name on it.
- **Camera scanning on real phones is not verified.** Camera scanning has not yet been tested on a physical iPhone or Android phone. Test it on your own devices before your event; manual entry of the reference is the backup.
- **Pass codes are shown once.** Lost links cannot be shown again; reissue the pass instead.
