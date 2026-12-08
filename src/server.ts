import { createApp } from './app';

// TODO: read the port from a config module instead of the environment directly.
const port = Number(process.env.PORT ?? 3000);

createApp().listen(port, () => {
  console.log(`Ghostwing Air API listening on http://localhost:${port}`);
});
