# Database Migration: MySQL stud_org_db → MongoDB

## [ ] 1. Export and provide SQL dump
- Export from phpMyAdmin: stud_org_db → Export → SQL file (`stud_org_db.sql`).
- Place at `./server/database/stud_org_db.sql` (directory will be created automatically when provided).
- Paste the first ~2000 characters (CREATE TABLE and first INSERTs) here for me to analyze structure.

## [ ] 2. Setup MongoDB
- Option A: Install MongoDB Community locally (https://www.mongodb.com/try/download/community).
- Option B: Create free Atlas cluster (https://www.mongodb.com/atlas), get URI.
- Add to `server/.env`: `MONGO_URI=your_mongodb_uri` (replace existing if any).
- Database name: `stud_org_db`.

## [ ] 3. Analyze & map schemas
- Map MySQL tables to Mongoose models (User, Organization, Membership, Event, Announcement, Document).
- Update models in `server/src/models/` if field mismatches.

## [ ] 4. Create migration script
- Create `server/migrate.js` to parse SQL dump and bulkInsert to MongoDB.

## [ ] 5. Run migration
- `cd server`
- `npm install mysql2 csv-parser` (if needed for parsing).
- `node migrate.js`

## [ ] 6. Verify data
- Start server: `npm run dev` in server/.
- Test endpoints: /api/organizations, /api/users, etc. via Postman or Swagger /api/docs.

## [x] 0. Created this TODO.md

**Next step:** Complete step 1 (provide dump content here), then reply 'ready to proceed'.

