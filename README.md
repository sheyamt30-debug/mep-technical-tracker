# MEP Technical Tracker (website)

Screens only. Every user signs in with their company Microsoft account and all data is read and written in a shared OneDrive folder through Microsoft Graph. Nothing is stored in this repository or on the website.

- `index.html` – the tracker (built file)
- `auth.html` – Microsoft sign-in return page (MSAL redirect bridge)
- `config.js` – Application (client) ID and Directory (tenant) ID from the Entra app registration (not secrets)
