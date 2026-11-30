# BitKeys

BitKeys is a tool for exploring the Bitcoin private key space. It generates Bitcoin addresses from private keys and checks their balances via the Blockchain.info API.

**Live Demo:** https://bitkeys.netlify.app

**Telegram:** [@bitkeysapp](https://t.me/bitkeysapp)

## Features

- **Manual Mode**: Navigate through pages of 128 addresses, select specific pages or positions
- **Auto Mode**: Automatically scan random pages until a balance is found
- **Puzzle Mode**: Search for keys to Bitcoin Puzzle addresses with real rewards
- **History**: All found addresses with balance or transaction history are saved locally
- **Multilingual**: English and Russian interface

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## Build

```bash
npm run build
```

## Security

Private keys are generated in the browser. Balance lookups send public addresses to Blockchain.info. New browser puzzle history stores only the public address and puzzle name. Copy the key from the result before leaving the page. Older browser history entries may still contain keys saved by previous versions.

## Optional AI page suggestions

Set `REACT_APP_AI_PAGES_URL` to a trusted endpoint you operate to enable live suggestions. The app sends a JSON POST with a `language` field and expects a response like `{"pages":[{"page":"123456","reason":"Example"}]}`. Send page numbers as decimal strings to preserve precision. For a cross-origin endpoint, allow requests from the app's origin.

Keep any model-provider credential on the server serving that endpoint. The browser uses built-in suggestions when the endpoint is unset, fails, or returns no valid pages. The endpoint is provided by the deployment operator.

## Disclaimer

This project is for educational purposes only. Never spend bitcoins you find — they may belong to someone else.
