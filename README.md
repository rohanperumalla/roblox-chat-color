# roblox name color

Type a Roblox username, pick a chat version, and the page shows the color that username gets in Roblox chat as an RGB value.

Live: https://roblox-chat-color.vercel.app

## Why the color follows the name

Roblox does not save a chat color per player. The client hashes the username and uses the hash to index a fixed palette, so the same name gets the same color everywhere. The palette changed across three chat versions, which is why there are v1, v2 and v3 buttons.

## How it works

- `scripts/generator.ts`: `ComputeNameValue` hashes the username, `GetNameColor` picks the palette entry for the chosen version. Each version has 8 colors; four stay the same across versions and four differ.
- `app/page.tsx`: the page itself. Usernames must be 3 to 20 characters.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Vercel.
