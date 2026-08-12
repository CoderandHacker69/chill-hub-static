# Chill Hub static site

This folder is the standalone Firebase Hosting version of Chill Hub. It contains only static pages, assets, and Firebase configuration.

## Preview locally

Use any static web server from this directory. Firebase CLI users can run:

```sh
firebase emulators:start --only hosting
```

## Deploy

The Firebase project is configured in `.firebaserc`.

```sh
firebase deploy --only hosting
```

## Structure

- `index.html` is the home page.
- `games/`, `settings/`, and `p/` contain feature pages.
- `index.css`, `settings.js`, and `lazy-background.js` are shared site assets.
- `firebase.json` defines hosting headers and the 404 page.

The proxy pages require Scramjet and BareMux endpoints from a compatible server; Firebase Hosting alone does not provide those backend endpoints.
