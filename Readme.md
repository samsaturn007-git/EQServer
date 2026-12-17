# Equator Reels API

An Express and MongoDB backend for a short-video feed. It handles sign-in, media uploads, reels, threaded conversations and rewards for the [React Native client](https://github.com/samsaturn007-git/equator-reels-mobile).

## Follow a reel through the API

| Stage | Route group | Implementation |
| --- | --- | --- |
| Establish identity | `/oauth` and `/user` | [Authentication controllers](controllers/auth/) |
| Upload the media | `POST /file/upload` | [Multipart route](routes/file.js) expects a field named `image` |
| Publish and browse | `/reel` and `/feed` | [Feed controllers](controllers/feed/) and [Mongoose models](models/) |
| Respond and react | `/comment`, `/reply` and `/like` | [Comments](controllers/feed/comment.js) and [replies](controllers/feed/reply.js) |
| Review rewards | `/reward` | [Reward controller](controllers/reward/reward.js) |

## Local setup

Install Node.js and npm, then provide a development MongoDB database and provider accounts. Create an untracked `.env` in the project root.

- Set `MONGO_URI` and optionally `PORT`. The default port is `3000`.
- Configure separate `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET` values and their `ACCESS_TOKEN_EXPIRY` and `REFRESH_TOKEN_EXPIRY` settings.
- Set `GOOGLE_CLIENT_ID` for Google sign-in. Uploads use `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.

```sh
npm ci
node app.js
```

[app.js](app.js) mounts authentication on individual route groups. The upload route is registered separately from the protected feed routes. Keep the development server isolated and review authorization, upload limits and media validation before exposing it publicly.

## Credits

Based on [Reelzzz Server by Ritik5Prasad](https://github.com/Ritik5Prasad/Reelzzz_server) · [Original tutorial channel](https://youtube.com/@user-vv5kf1nw9j)

The original documentation references MIT terms while the package manifest lists ISC. Confirm the applicable terms with the upstream project before redistribution.
