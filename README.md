# DeployNest demo API

Approve this source with the Express preset. Use port `3000` and health path `/health`.

Set these variables in the project's **Environment variables** panel before deploying.

| Variable | Value |
| --- | --- |
| `DEMO_WEB_ORIGIN` | `https://fullstack-web.apps.deploynest.site` |
| `DEMO_LABEL` | A public display name, such as `DeployNest demo API` |
| `DEMO_RUNTIME_TOKEN` | A random value generated for this example |

The API reads its configuration at startup. The status route confirms whether configuration is available and returns the public display name. The token stays in the server process. The status response allows browser requests from the configured frontend origin.
