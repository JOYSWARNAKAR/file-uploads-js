# File Uploads with Multer

A small Express application that accepts a file from a browser form and saves it to disk with [Multer](https://github.com/expressjs/multer).

## Features

- Accepts `multipart/form-data` uploads through an HTML form.
- Uses Multer's disk storage engine to save uploaded files.
- Handles one uploaded file per request with `upload.single('file')`.
- Prefixes the original filename with a timestamp to help distinguish uploads.
- Makes upload details available as `req.file`, including the original name, MIME type, size, and saved path.
- Demonstrates Multer's storage configuration. Multer also supports memory storage, multiple files and fields, file filters, and upload limits.

## Requirements

- Node.js
- pnpm

## Run locally

Install dependencies and start the server from the project directory:

```sh
pnpm install
pnpm start
```

For development with Node's watch mode:

```sh
pnpm dev
```

Open [http://localhost:8000](http://localhost:8000), choose a file, and submit the form. The server logs the upload metadata and redirects back to the home page.

## How the upload works

1. The form in `public/index.html` uses `method="post"` and `enctype="multipart/form-data"` to send the selected file to `/upload`.
2. Its input is named `file`, matching the route middleware `upload.single('file')`.
3. Multer parses the multipart request and uses `diskStorage` to write the file to `./uploads`.
4. The filename callback creates a name from the current timestamp and the original filename.
5. After the file is written, Multer puts its metadata on `req.file`; the route logs it and redirects to `/`.

The `uploads` directory must exist because this app supplies the destination using a callback. Create it in the project directory before starting the server if it is missing. Uploaded files are stored locally; this app currently serves only the `public` directory, so it does not expose uploaded files as public URLs.

## Multer in this project

Multer is Express middleware for handling `multipart/form-data`, which is the form encoding used for file uploads. It processes the incoming file stream and makes uploaded-file information available to the route handler.

This app configures Multer with `diskStorage`:

- `destination` selects the local directory where uploaded files are written.
- `filename` determines the stored name.
- `single('file')` accepts one file from the form field named `file` and exposes it as `req.file`.

Multer also provides memory storage, multiple-file and mixed-field middleware, file filtering, and limits for file size and field counts. Those options are not configured in this example. In particular, this app does not currently restrict file types or sizes; add appropriate validation and limits before using it with untrusted uploads.

## Proof of work

The console output below shows successful uploads and the metadata Multer exposes on `req.file`. The saved destination shown in this captured run reflects the configuration at that time.

![Multer upload console output](assets/image.png)
