# Gli Amici Del 10

<img src="src/assets/icon.png" alt="Gli Amici del 10 icon" width="64" align="right" />

A math game for children.

It helps kids quickly find the pairs of numbers that add up to ten.

## Install

The game runs in the browser, no app store needed.

Open **[civa86.github.io/amici-del-10](https://civa86.github.io/amici-del-10/)** on your phone, tablet or computer and start playing.

#### Add it to the home screen

Installed on the home screen, the game opens full screen like a native app, with its own icon.

**iPhone / iPad (Safari)**

1. Open the link in **Safari**.
2. Tap the **Share** button.
3. Choose **Add to Home Screen**.
4. Make sure **Open as Web App** is on, then tap **Add**.

**Android (Chrome)**

1. Open the link in **Chrome**.
2. Tap the **⋮** menu in the top-right corner.
3. Choose **Install app** (or **Add to Home screen**).
4. Confirm with **Install**.

**Desktop (Chrome / Edge)**

1. Open the link.
2. Click the **install** icon at the right of the address bar.
3. Confirm with **Install**.

> After a new version is released, close and reopen the app to load it.

## Development Setup

#### Requirements

- NodeJS >=24.12.0
- Yarn 1.22.22
- ImageMagick 7

#### Usage

```sh
# Install dependencies
yarn install
# Generate Icons
yarn icons
# Compile and Hot-Reload for Development
yarn dev
```

## Release

Release of new versions are managed with **git flow**

Merge a release on the **main** branch will trigger the GitHub Action that will build and deploy the application under GitHub Pages hosting.
