🇬🇧 [English version](./README.md)

- OBS: Norsk versjonen er oversatt av KI, derfor kan den ha rare/forvirrende ordbruk og vokubulær.

# Help Desk System

Et ticketsystem som fortsatt er under utvikling under **MIT-lisensen**—bruk og endre koden som du vil. Per 20. desember 2026 er det mest laget for e-sportlaget på skolen vår.

## Prosjektstruktur

```text
HelpDesk-System/
├── client/        # Frontend-app (Vite / dev server på port 5173 og 5174)
├── server/        # Backend API (dev server på port 8080)
└── package.json   # Root workspace / scripts
```

## Komme i gang

### Krav

- **Node.js 22.5+** og **npm** (last ned fra den [offisielle Node.js-siden](https://nodejs.org/)).
- **Git** (valgfritt, hvis du vil clone i stedet for å laste ned ZIP).

### Installasjon

Clone repoet med Git:

```bash
git clone [https://github.com/Blazey485/HelpDesk-System.git](https://github.com/Blazey485/HelpDesk-System.git)
```

Eller [last ned ZIP-fila](https://github.com/Blazey485/HelpDesk-System/archive/refs/heads/main.zip) og pakk den ut.

Åpne en terminal i prosjektmappa:

```bash
cd "path/to/HelpDesk-System"
```

Installer pakker i rotmappa, og deretter i `client/` og `server/`:

```bash
npm install
cd client && npm install
cd ../server && npm install
```

### Kjøre lokalt

Du må ha **to terminalvinduer** åpne samtidig:

1. **Frontend** (`client/`):

   ```bash
   cd client
   npm run dev
   ```

   Frontend har to sider:
   - **Brukerportal (forum/tickets):** `http://localhost:5173/` — der brukere sender inn tickets.
   - **Admin-portal:** `http://localhost:5174/admin` — der admins styrer og endrer tickets.

2. **Backend** (`server/`):
   ```bash
   cd server
   npm run dev
   ```
   Kjører på `http://localhost:8080/api`

## Bidra og regler

1. **Navngiving:** Bruk `camelCase` på variabler som brukes i flere filer.
   - `helloWorld` ✅
   - `HelloWorld` ❌
   - `hello_world` ❌
2. **Pull requests:** Skriv en tydelig forklaring på hva du har endret. Hvis det er vanskelig å skrive, bare finn meg på skolen så tar vi det der ✌️

### Før du pusher til branch

- `npm install` i root-mappa til repoet
- Commit oppsettfilene først (config, hook, workflow)
- Lagkamerater merger/pusher det de jobber med før den store format-commiten
- `npm run format` <- før `git add`
- `git add .`
- `git commit -m "melding"`
- `npm run format:check` går gjennom uten feil
- Gjør en rotete endring, trykk Ctrl+S, kjør `git diff`: bare den rotete endringen vises
- `git push` til branchen din

## Feilsøking

- **Feil Node-versjon:** Sjekk `node -v` og oppdater til **22.5+** hvis du trenger det.
- **Porten er allerede i bruk (`5173`, `5174` eller `8080`):** Stopp den andre prosessen som kjører, eller endre porten i appen.
- **Feil ved installasjon / gamle lockfiles:** Slett `node_modules` i mappa som feiler (`client`, `server` eller root) og kjør `npm install` på nytt.

## Hvor filene ligger

### Client (`client/src/`)

Mesteparten av frontend-koden ligger i `client/src/` (sjekk hvor CSS-filene til `forum.jsx` ligger så det stemmer med repoet). `Admin.jsx` bruker Tailwind.

- `Admin.jsx` — Admin-side for å styre tickets og endre status.
- `App.jsx` — Var først tenkt som en login-side, men brukes ikke nå; bare ignorer den.
- `forum.jsx` — Side/skjema der brukere lager tickets.
- `main.jsx` — Startfila der appen rendres.

### Server (`server/`)

- `index.js` — Samler og kobler sammen rutene.
- `routes/` — Route-filer (`GET`, `POST`, `PATCH`).
- `database.js` — Oppsett av SQLite-tabeller.
- `uploads/` — Bilder som blir lastet opp med tickets.
- `tickets.db` — SQLite-databasefila der tickets lagres.
