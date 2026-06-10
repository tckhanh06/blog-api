import Redis from 'ioredis';

const redis = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || undefined,
    db: process.env.REDIS_DB || 0,
    retryStrategy(times) {
        if (times >= 5) {
            return null; // Stop retrying after 5 attempts
        }
        return Math.min(times * 50, 2000); // Retry after 50ms, increasing up to 2 seconds
    }
});

redis.on('connect', () => {
    console.log('Connected to Redis');
}
);

redis.on('error', (err) => {
    console.error('Redis connection error:', err);
});

export default redis;