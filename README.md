# IIITDMK College Chatbot — Vercel Full-Stack Deployment

This project uses the same Vercel multi-service layout as the supplied WebCraftAI deployment archive:

- `client/` — React + Vite frontend service
- `server/` — Express backend service
- root `vercel.json` — routes `/api/*` to Express and all other paths to the Vite frontend

## Deploy to Vercel

1. Extract this ZIP.
2. Push the **contents of this project folder** (the files `vercel.json`, `client/`, `server/`, and `package.json`) to the root of a new GitHub repository.
3. In Vercel, import that GitHub repository as one project.
4. Keep the project Root Directory at `.` (repository root). Do not set it to `client` or `server`.
5. Add the required environment variables to the **server service** in Vercel. If Vercel presents service-specific environment settings, add them to the `server` service; do not expose secrets to the client.
6. Deploy. Test `https://YOUR-PROJECT.vercel.app/api/health`.

## Environment variables

### Required (server only)

| Name | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string. Used for user accounts and the RAG knowledge collection. |
| `GOOGLE_API_KEY` | Google AI Studio API key used by Gemini chat and Gemini embeddings. |
| `JWT_SECRET` | Long, random secret used to sign and verify login tokens. |

### Optional (server only)

| Name | Purpose |
| --- | --- |
| `JWT_EXPIRES_IN` | JWT lifetime; defaults to `7d`. |
| `CLIENT_URL` | Only required if a separate frontend origin calls the API. For this same-project deployment, leave it unset. |
| `PORT` | Local Express port only; Vercel manages the serverless service port. |

**Do not add `MONGODB_URI`, `GOOGLE_API_KEY`, or `JWT_SECRET` as `VITE_*` variables.** They are server secrets.

## MongoDB Atlas setup

- Create a database user and use its credentials in `MONGODB_URI`.
- Configure Atlas Network Access to allow Vercel server connections. For a simple serverless setup this is often `0.0.0.0/0`; protect access with a strong database username/password.
- The RAG service uses database `iiitdmk_db`, collection `knowledge_docs`, and Atlas Vector Search index name `iiitdmk_vector_index`.
- Create/configure that Atlas Vector Search index with the correct embedding field and dimensions for `gemini-embedding-001`. The ZIP does not create the Atlas index automatically.

## API health check

After deployment, open:

`https://YOUR-PROJECT.vercel.app/api/health`

A successful response indicates the Express service connected to MongoDB and completed knowledge-base initialization. The first request may take longer because it loads and indexes the text knowledge base.

## Local development

- Frontend: `npm run dev:client`
- Backend: `npm run dev:server`

The frontend uses `/api` in production and `http://localhost:5000/api` locally (unless `VITE_API_URL` is set in the client build environment).

## Notes

- Vercel serverless instances are ephemeral. MongoDB Atlas is used for persistent data.
- Knowledge-base initialization is cached per warm server instance. MongoDB remains the persistent store between instances.
- If deployment logs report a missing package, confirm that the `server` service installs from `server/package.json` and its lockfile.
