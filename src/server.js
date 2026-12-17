const { app } = require('./app');

const port = process.env.PORT || 3000;

const server = app.listen(port, (error) => {
  if (error) throw error;
  console.log(`App is running on port ${port}`);
});

// Lets "docker stop" shut the app down quickly and cleanly
process.on('SIGTERM', () => server.close(() => process.exit(0)));
