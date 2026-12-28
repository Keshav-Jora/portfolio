# Contact form setup

The static portfolio submits the form with a native `fetch` POST to Formspree. Its configured endpoint is public frontend configuration, not a private secret:

```html
action="https://formspree.io/f/xrpkjevp"
```

## Owner setup

1. In the Formspree account, confirm that this form's recipient is `kesujora01@gmail.com` and complete any provider verification it requests.
2. If the form is recreated, replace the `action` on `#contact-form` in `index.html` with the new endpoint supplied by Formspree. Never invent a form ID or add account secrets to frontend code.
3. Test a valid submission and confirm receipt in the configured inbox. Test an invalid submission and a failed/network-off submission.

The form validates name, email and message, has a hidden `_gotcha` honeypot, blocks duplicate submits while a request is pending, and retains the direct email link and copy-email button as fallbacks. Only a successful HTTP response from Formspree produces the submitted confirmation; this confirms provider acceptance, not delivery into a recipient's inbox.

## Current verification

- Source inspection: the real endpoint is present; no placeholder guard is needed.
- Client-side required-field and format checks: implemented; a fresh browser interaction run was not available during the repository audit.
- Formspree POST: a previous local verification received HTTP 200 from the provider. That confirms provider acceptance only, not inbox delivery.
- Formspree rejection/network failure with a configured endpoint: not freshly tested during this audit.
- Receiving-email ownership and verification: not inspectable without access to the Formspree account dashboard.
