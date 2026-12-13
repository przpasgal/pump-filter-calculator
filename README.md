# Pump filter calculator

A web calculator that computes the required filtration flow for an electroplating bath.

`Q [m³/h] = V [l] × n [1/h] / 1000`

- `V`: bath volume
- `n`: bath turnovers per hour

Version 1.0.0 computes the flow only. The selected process and filtration type do not affect the result yet.

## Development

```sh
npm install
npm run dev
```

`npm run check` runs Prettier, ESLint, the type check and the production build.

## Deployment

Every push to `main` is built and published by `.github/workflows/deploy.yml`.
In the repository settings, set **Pages → Source** to **GitHub Actions**.
