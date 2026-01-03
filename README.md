# Auso Node POC API

Small proof-of-concept Node.js REST API to replace `create_exten.php` behavior.

Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```bash
cd node-poc-api
npm install
```

3. Start the server:

```bash
npm start
```

Endpoint

- `POST /api/extensions` — create extension (body: `extension,password,context,exten_type,updatedby`)

This POC inserts into the existing `au_exten` table, runs the existing `sipuser.sh` script, and triggers `asterisk -rx "sip reload"`.
