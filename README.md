# Forma — visual site studio

A Webflow-inspired reference app for building and managing sites locally. Forma is an original demo identity; it does not use Webflow branding or assets.

## Run locally

Requirements: Node.js 20+ and MongoDB.

Copy .env.example to .env.local and set MONGODB_URI=mongodb://127.0.0.1:27017/webflow_ref, then run:

    npm install
    npm run seed
    npm run dev

The app binds to http://127.0.0.1:4003. The production server uses the same fixed host and port with npm run build followed by npm run start.

## Features

- Site dashboard with project cards, creation flow, page counts, and draft/published state.
- Visual designer with desktop/tablet/mobile canvases, draggable/resizable sections, text, image placeholders, and buttons; page and layer navigator; layout, typography, color, spacing, and corner-radius inspector; autosave.
- Page add, duplicate, rename, and delete, with a final-page safeguard.
- CMS collections and items with inline editing, search, create, and delete.
- Local preview and publish status. Publishing only marks the project as published in the local demo database; it does not deploy to an external host.
- MongoDB persistence with typed Mongoose models, cached DB connection, Zod request validation, query/service layer, and thin route handlers.
- Loading, empty, retry/error, save, and unavailable states; responsive dashboard/CMS and compact editor layout.

## Data and seed

The default database is webflow_ref. npm run seed inserts the starter Morrow Studio project and its Journal collection only when their stable seed identifiers are absent. It never drops, clears, or overwrites existing data. To isolate checks, use MONGODB_URI=mongodb://127.0.0.1:27017/webflow_ref_test.

## Limitations

This is a local reference application rather than a production website builder. It has no authentication, collaboration, asset uploads, code export, custom domains, or external deployment. The image element is a placeholder, the editor operates on a simplified absolute-position canvas, and responsive breakpoints are editor viewport presets rather than a full CSS breakpoint system. CMS field types are currently text-based.
