# PatientPath

A lightweight patient directory and appointment tracker for a small practice.
Search records, review visit details, register a patient, and add an appointment.
All records stay in the current browser.

## Getting started

```sh
npm install
npm run dev
```

Run `npm run build` for a static production bundle, `npm run preview` to test
the bundle locally, and `npm run lint` to check the source.

## Deployment and privacy

Deploy the generated `dist/` directory on any static host. The application does
not include a backend, authentication, or cross-device sync. Patient records
are stored in this browser's localStorage. This is a prototype only: use
fictional data, and never enter protected health information.

