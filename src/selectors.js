// All DOM knowledge about Jira lives here. When Jira changes its markup, fix this file only.
// eslint-disable-next-line no-unused-vars
const JBE_SELECTORS = {
  // Containers whose click-to-edit we block. Order: most specific first.
  fields: {
    summary: [
      '[data-testid="issue-field-summary.ui.issue-field-summary-inline-edit--container"]',
      '[data-testid="issue.views.issue-base.foundation.summary.heading"]',
      '[data-testid*="summary"][data-testid*="inline-edit"]',
    ],
    description: [
      '[data-testid="issue.views.field.rich-text.description"]',
      '[data-testid*="rich-text.description"]',
      '[data-testid*="description"][data-testid*="inline-edit"]',
    ],
  },

  // Jira's own (visually hidden) a11y "edit" button inside each field. Clicking it enters edit mode.
  editButton: [
    'form button[aria-label$=", edit"]',
    'form button[aria-label^="Edit"]',
  ],

  // If any of these exist inside the field container, the field is already in edit mode → don't interfere.
  editing: [
    '.ProseMirror[contenteditable="true"]',
    '[contenteditable="true"]',
    'textarea',
    'input[type="text"]',
    '[data-testid*="editor-container"]',
  ],

  // Clicks on these are always allowed through (links, task checkboxes, media, expand/copy buttons...).
  passthrough: [
    'a[href]',
    'input[type="checkbox"]',
    '[data-task-local-id]',
    'button',
    '[role="button"][aria-expanded]',
    'img',
    '[data-node-type="media"]',
    '.mediaSingleView-content-wrap',
    '[data-mention-id]',
    '[data-inline-card]',
    '[data-card-url]',
  ],
};
