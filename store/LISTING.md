# Chrome Web Store submission — copy/paste sheet

Developer Dashboard: https://chrome.google.com/webstore/devconsole

Upload: `dist/edit-blocker-<version>.zip` (build with `./scripts/package.sh`).

---

## Tab: Store listing

### Title (from manifest)
```
Edit Blocker for Jira
```

### Summary (from manifest, ≤132 chars)
```
Stop accidental click-to-edit on Jira issue Summary and Description. Option+click or the Edit button when you mean it.
```

### Description
```
Tired of Jira jumping into edit mode every time you click on an issue's description just to read it, select some text, or place your cursor?

Edit Blocker for Jira makes the issue Summary and Description read-only on click. You edit only when you mean to.

HOW IT WORKS
• Click anywhere in the Summary or Description: nothing happens. Read, scroll and select text freely.
• Option+click (Alt+click on Windows) the field to edit it as usual.
• Or hover the field and press the small "✏️ Edit" button.
• Links, task checkboxes, images, mentions and buttons inside the description keep working.
• Comments and sidebar fields are left untouched.

OPTIONS (toolbar popup)
• Turn blocking on/off — an "OFF" badge shows when it's disabled.
• Show or hide the ✏️ Edit button.
• Debug log for troubleshooting.

PRIVACY
• No data collection, no analytics, no network requests.
• Only your three on/off preferences are stored, in Chrome sync storage.
• Runs only on Jira Cloud pages (*.atlassian.net). Confluence pages are excluded.

Open source: https://github.com/davyineh/jira-edit-blocker

Edit Blocker for Jira is an independent project and is not affiliated with or endorsed by Atlassian. Jira is a trademark of Atlassian.
```

### Category
`Productivity` → `Workflow & Planning`

### Language
`English`

### Graphic assets
| Asset | Size | File |
|---|---|---|
| Store icon | 128×128 | `icons/icon128.png` |
| Small promo tile | 440×280 | `store/promo-small.jpg` |
| Screenshot 1 | 1280×800 | `store/screenshot-1-1280x800.jpg` |
| Screenshot 2 | 1280×800 | `store/screenshot-2-1280x800.jpg` |

**Screenshot ideas** (use a personal/free Jira site with dummy issues — never a company site):
1. Issue view with the mouse over Description and the "✏️ Edit" button visible. Caption: *Click to read — edit only when you mean it.*
2. Description in edit mode after pressing ✏️ Edit. Caption: *Option+click or press Edit to start editing.*
3. The toolbar popup open over a Jira page. Caption: *Toggle blocking and the Edit button.*

macOS: `Cmd+Shift+4`, then `Space` to capture a window. Resize to 1280×800 with:
`sips -z 800 1280 screenshot.png --out screenshot-1280x800.png` (crop first if the aspect ratio isn't 16:10).

### Additional fields
- Official URL: _(leave empty)_
- Homepage URL: `https://github.com/davyineh/jira-edit-blocker`
- Support URL: `https://github.com/davyineh/jira-edit-blocker/issues`

---

## Tab: Privacy practices

### Single purpose description
```
Prevents accidental inline editing of the Summary and Description fields on Jira Cloud issue pages. Clicks on these fields are ignored unless the user Option/Alt+clicks or presses the extension's Edit button.
```

### Permission justification

**storage**
```
Saves the user's three on/off preferences (block click-to-edit, show Edit button, debug log) so they persist across sessions and devices.
```

**Host permission (https://*.atlassian.net/*)**
```
Jira Cloud sites are hosted on *.atlassian.net subdomains that differ per organization. The content script must run on these pages to intercept clicks on the issue Summary and Description. It does not read, store or transmit page content. Confluence (/wiki/*) is excluded.
```

### Are you using remote code?
`No, I am not using remote code.`

### Data usage
Tick **none** of the data-type boxes (the extension collects no user data).

Tick all three certifications:
- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

### Privacy policy URL
```
https://github.com/davyineh/jira-edit-blocker/blob/main/PRIVACY.md
```

---

## Tab: Distribution
- Payments: Free
- Visibility: `Public` (or `Unlisted` to share by link only)
- Regions: All regions

---

## Tab: Account (one-time)
- Contact email must be verified. Use a **personal** email.
- Publisher display name: e.g. `davyineh`.

---

## Releasing an update
1. Bump `version` in `manifest.json`.
2. `./scripts/package.sh`
3. Dashboard → Package → Upload new package → Submit for review.
