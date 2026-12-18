# Deniakana

Deniakana is a private server for the *Aokana* mobile game client, written in Node.js. The client talks
to its server over HTTP; this project answers those calls in the format the client expects.
This project was developed together with [r0neko](https://github.com/r0neko)

It is an early prototype (2021): the request format and the response encryption are
implemented, but most answers are placeholders, and there are no accounts or database yet.

## How the protocol works

- **Requests.** Every call goes to `/` or `/index.php`, as GET or POST, with the action in
  the `jb` query parameter, for example `?jb=user-get_user_info` or `?jb=common-boot_info`.
- **Responses.** A JSON envelope:
  ```json
  {
    "api_status": "OK",
    "result": { "...": "action-specific data", "process_status": "OK", "process_message": "" },
    "accsess_time": "2021-07-27 12:34:56"
  }
  ```
  (`accsess_time` is how the game spells it.)
- **Encryption.** The envelope is encrypted with Rijndael using 128-bit blocks and a
  16-byte key, which is AES-128, in ECB mode with PKCS#7 padding, then sent as hex.
  The key is a constant inside the client. It is **not included** here: set it in
  `AOKANA_API_KEY`.
- **Session.** `api-exe_assume_user` hands out the user ID and token, each encrypted
  and prefixed with the current time (HHMM).

### Implemented actions

| Action | Answer |
|---|---|
| `api-get_top_image` | Title screen image URL and welcome message |
| `api-exe_assume_user` | User ID and session token |
| `common-boot_info` | Asset bundle lists (empty) and tutorial state |
| `user-get_user_info`, `user-get_simple_user_info` | A fixed test profile |
| `common-get_master_update_info` | No master data updates |
| card, skill, character, equipment and item master data (10 actions) | Empty tables |

Any other action gets an empty result with `api_status: "OK"`, and is logged so it can be
implemented next.

## Setup

Requirements: Node.js 20.6 or newer.

```sh
npm install
cp .env.example .env    # then set AOKANA_API_KEY
npm start
```

On first start, `config/aokana.json` is created with the server settings (port, HTTPS
certificate paths, reverse proxy, title image URL, debug logging). Point the client's API
host at this server, for example through DNS or a hosts file entry.

## Project structure

```
index.js                 entry point
src/Aokana/
  index.js               startup
  Webserver.js           Express server (HTTP or HTTPS)
  Crypto.js              response encryption
  Config.js              settings and their defaults
  API/Router.js          routes / and /index.php to the handler
  API/Handler.js         reads `jb`, runs the action, builds and encrypts the envelope
  API/Handlers/          one file per action
src/ConfigManager/       JSON config file with defaults
src/Logger/              colored console logging
test/                    encryption and API tests
```

## Tests

```sh
npm test
```

`crypto.test.js` checks the encryption, including the AES-128 test vector from FIPS-197.
`api.test.js` starts the server and calls it the way the client does, then decrypts the answers.
The tests use a dummy key, so they do not need the real one.

## License

[MIT](LICENSE)
