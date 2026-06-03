const { createClient } = require('redis');

const client = createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});

client.on('error', (err) => {
  console.error(' Redis error:', err);
});

(async () => {
  try {
    await client.connect();
    console.log(' Redis connected');
  } catch (err) {
    console.error(' Redis connection error:', err);
  }
})();

module.exports = client;