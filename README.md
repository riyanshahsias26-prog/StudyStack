# StudyStack

An all-in-one student productivity workspace for courses, notes, assignments, deadlines, and study progress.

## Current starter

This repository contains the initial Next.js + TypeScript foundation and a working dashboard prototype with:
- Course overview cards
- Assignment and deadline tracking
- Search and status filters
- A weekly study overview
- Responsive layout

Canvas LMS sync, authentication, persistent storage, AI summaries, flashcard generation, and analytics are planned next. They are not yet implemented in this starter.

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide icons

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    page-content.tsx
```

## Roadmap

- [ ] Add sign-in and user accounts
- [ ] Add a database for courses, assignments, and notes
- [ ] Integrate Canvas using its authorised OAuth/API flow
- [ ] Add file and note organisation per course
- [ ] Add AI-assisted note summaries and flashcards
- [ ] Add reminders, study planning, and productivity analytics
- [ ] Add automated tests and continuous integration

## Security

Never commit API keys, Canvas access tokens, passwords, or other secrets. Use environment variables and an authorised Canvas integration. StudyStack should never ask users to share their Canvas password.

## Contributing

Issues and pull requests are welcome. For substantial changes, open an issue first to discuss the proposal.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
