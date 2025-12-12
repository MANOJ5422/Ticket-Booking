# Ticket-Booking
# Ticket Booking Frontend


## Setup
1. Install dependencies: `npm install`
2. Set API url: create `.env` with `VITE_API_URL=http://localhost:4000/api`
3. Run: `npm run dev`


## Assumptions
- Backend endpoints exist at `/shows`, `/shows/:id`, `/shows/:id/book`.
- Booking API returns updated show with seat statuses.


## Known limitations
- No authentication backend (mock role toggle in UI).
- Seat layout is simple; for doctor appointments `totalSeats` can be undefined.


// file: Additional-notes.txt
// Suggestions for extensions:
// - Add optimistic UI and socket polling for real-time seat updates.
// - Improve seat selection animation with Framer Motion.
// - Add better form validation with react-hook-form + zod.


// End of scaffold