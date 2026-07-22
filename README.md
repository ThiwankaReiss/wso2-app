# is-react — WSO2 Identity Server Integration Demo

A React single-page application that demonstrates integrating a custom frontend with the **WSO2 Identity Server (Asgardeo)** using the OIDC Authorization Code + PKCE flow.

> Built as a proof of concept to showcase real-world capability with a WSO2 product.  
> Majority of the codebase is hand-coded. Bootstrap snippets were used for rapid UI development. Generative AI was used for debugging assistance.

---

## Purpose

This application was built to demonstrate that I have the skills and capacity to:

- Integrate a custom web application with the **WSO2 Identity Server API**
- Implement secure authentication using **Asgardeo's React SDK**
- Build a production-ready React project using **Vite** and **Bootstrap 5**

---

## Features

- **Sign In / Sign Out** via Asgardeo (WSO2 hosted identity provider)
- **User session management** — shows authenticated user state across the app
- **Project carousel** — showcases 6 core engineering projects with images
- **Download CV** button — serves a PDF directly from the asset bundle
- **Portfolio link** — links to the live GitHub Pages portfolio
- **Responsive navbar** — collapses on mobile, includes auth controls

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite |
| Auth / Identity | Asgardeo (`@asgardeo/react`) — WSO2 Identity Server |
| UI | Bootstrap 5.3 + Bootstrap Icons |
| Linting | oxlint |

---

## Project Structure

```
is-react/
├── public/
├── src/
│   ├── assets/              # Images and CV.pdf
│   ├── components/
│   │   ├── NavBar.jsx       # Top navigation with auth controls and CV download
│   │   ├── Carousel.jsx     # Auto-playing project image carousel (6 slides)
│   │   ├── Card.jsx         # Info card with sign-in prompt and links
│   │   ├── SignInBtn.jsx     # Asgardeo sign-in / sign-out / user dropdown
│   │   └── DownloadCV.jsx   # CV download button (btn-warning)
│   ├── App.jsx              # Root layout — NavBar + Carousel + Card
│   ├── App.css              # Custom styles (sky-blue-to-white gradient utility)
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point — AsgardeoProvider wraps the app
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- An [Asgardeo](https://console.asgardeo.io) account with a registered Single Page Application

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Asgardeo

Edit `src/main.jsx` and replace the values if needed:

```jsx
<AsgardeoProvider
  clientId="YOUR_CLIENT_ID"
  baseUrl="https://api.asgardeo.io/t/YOUR_ORG_NAME"
  scopes="openid profile"
>
```

Set the **Authorized Redirect URL** in your Asgardeo app console to:

```
http://localhost:5173
```

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. Build for production

```bash
npm run build
```

---

## Authentication Flow

```
User clicks Sign In
      ↓
Redirect to Asgardeo login page (OIDC Authorization Code + PKCE)
      ↓
User enters credentials
      ↓
Asgardeo redirects back with auth code
      ↓
SDK exchanges code for access token + ID token
      ↓
App renders signed-in state (UserDropdown, SignOutButton)
```

No client secret is required — PKCE makes this secure for browser-based SPAs.

---

## Author

**Thiwanka Reiss**  
Engineering Undergraduate — University of Moratuwa  
[Portfolio](https://thiwankareiss.github.io/ThiwankaReiss/) · [GitHub](https://github.com/ThiwankaReiss) · thiwankar2003@gmail.com · +94 75 094 4507


The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
