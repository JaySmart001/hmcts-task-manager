const { initialise } = require('./database');
const app = require('./app');

const PORT = process.env.PORT || 4000;

async function start() {
  await initialise();
  app.listen(PORT, () => {
    console.log(`HMCTS Task Manager API running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
