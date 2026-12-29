# Architecture
- Keep the portfolio on the existing Vite / React Router stack; use a shared Outlet layout and explicit project routes so project links are shareable.
- Store fixed uploaded documents and their pre-rendered previews as Lovable Asset pointers; lazy-load PDF.js only when the document viewer opens to keep the homepage light.
