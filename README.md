# Edit Blocker for Jira

Chrome extension that stops Jira Cloud from jumping into edit mode when you click the **Summary** or **Description** of an issue.

- Click to read, select and copy text — no accidental editing.
- **Option/Alt + click** the field, or hover and press **✏️ Edit**, when you actually want to edit.
- Links, task checkboxes, images, mentions and buttons inside the description keep working.
- Comments and sidebar fields are untouched.
- Only runs on Jira (`*.atlassian.net`), not on Confluence (`/wiki`).

## Install

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select this folder.
3. Reload your Jira tab.

## Options (toolbar popup)

| Option | Default |
|---|---|
| Block click-to-edit | on |
| Show ✏️ Edit button | on |
| Debug log (console) | off |

When blocking is off the toolbar icon shows an **OFF** badge.

## When Jira changes its markup

All DOM knowledge lives in [`src/selectors.js`](src/selectors.js). Turn on **Debug log**, see which clicks are (or aren't) blocked in the DevTools console, and adjust the selectors there.

## Privacy

No network requests, no analytics. The only stored data is the three option toggles (`chrome.storage.sync`). See [PRIVACY.md](PRIVACY.md).

_Not affiliated with or endorsed by Atlassian. Jira is a trademark of Atlassian._
