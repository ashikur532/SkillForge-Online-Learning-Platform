# SkillForge Interactive Prototype v3

This version is built as a presentation-ready interactive frontend prototype.

## Run

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Important interaction rule

Every visible button in this prototype has a defined action:
- navigation buttons open their page
- course buttons open course details
- Continue opens the learning screen
- lesson buttons change lessons
- progress is saved in browser localStorage
- quiz buttons open the quiz, submit an answer and show results
- AI Tutor sends messages and handles empty input
- profile edit/save works
- settings toggles work and persist
- notification bell opens a notification panel
- certificate view/download actions show a safe demo response
- search filters courses
- filters change course/quiz lists
- back buttons always return to a valid screen

## Safety-oriented prototype behavior

This is still a frontend prototype, not a real production learning/payment system. It does not process money or irreversible transactions. It uses local demo data and localStorage. A production version should add a backend, authentication, database transactions, server-side validation, audit logs, idempotency keys, rate limits, backups, monitoring, automated tests and proper error recovery before real users depend on it.

The UI also includes an error boundary so an unexpected React rendering error shows a recovery screen instead of a blank page.
