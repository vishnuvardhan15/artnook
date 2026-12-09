# makeurart (rebuilt, no Firebase, no Google login)

- Email + password signup/login (JWT cookie)
- Images stored on Cloudinary
- MongoDB Atlas database

## Environment variables (set on your host, e.g. Vercel / Render)
See `server/.env.example`:
ATLAS_URL, JWT_SECRET, CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET

The Cloudinary preset must be an **Unsigned** upload preset.
The client is already built in `client/build`; the server serves it.

## Run locally
cd server && npm install && cp .env.example .env   # fill it in
npm run dev                                        # http://localhost:8000

## Changing the frontend
cd client && npm install && npm run build   # commit the new client/build
