import { createApp } from "./app";
import { createDatabase } from "./db";

const port = Number(process.env.PORT ?? 8787);
const db = createDatabase();
const app = createApp(db);

app.listen(port, () => {
  console.log(`personal-dashboard server listening on http://localhost:${port}`);
});
