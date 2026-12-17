# docker-cicd-demo

A small practice app with automated tests, a Dockerfile and a GitHub Actions pipeline. Built with Node.js and Express.

Research answers are in [RESEARCH.md](RESEARCH.md).

## Endpoints

| Request | Response |
|---|---|
| `GET /health` | `200` `{"status":"ok"}` |
| `GET /tax?amount=1000` | `200` `{"amount":1000,"tax":50}` (5% tax) |
| `GET /tax?amount=abc` | `400` `{"error":"amount must be a number, 0 or more"}` |

A missing, empty or negative amount also returns `400`.

## Run with Docker

Docker Desktop must be running.

```bash
docker build -t docker-cicd-demo .
docker run -d --name demo -p 3000:3000 docker-cicd-demo
```

Open http://localhost:3000/health in a browser.

Stop and remove the container:

```bash
docker rm -f demo
```

## Run without Docker

Needs Node.js 22 or newer.

```bash
npm ci
npm start
```

## Tests

```bash
npm test
```

1. `/health` returns `200` and `ok`
2. `/tax` returns the right tax for a valid amount
3. Negative test: `/tax` rejects missing, empty, text and negative amounts with `400`

## Pipeline

The pipeline is in `.github/workflows/ci.yml` and runs on every push.

1. **Run tests** installs the dependencies and runs the tests.
2. **Build Docker image** builds the image, starts it and checks `/health`.

The second job has `needs: test`. If a test fails, the job is skipped and no image is built.
