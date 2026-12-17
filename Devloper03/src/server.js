require('dotenv').config();

const app = require('./app');
const { connectDatabase } = require('./config/database');

async function startServer() {
  if (process.env.MONGO_URI) {
    await connectDatabase();
    console.log('Connected to MongoDB');
  } else {
    console.warn('MONGO_URI is not set; starting without a database connection');
  }

  const port = Number(process.env.PORT || 5000);
  return app.listen(port, () => {
    console.log(`Orders and Payments API listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start Orders and Payments API:', error);
    process.exitCode = 1;
  });
}

module.exports = { startServer };
