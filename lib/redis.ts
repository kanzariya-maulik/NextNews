import { createClient } from 'redis';

const client = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD || 'yvWhZtbLpmGNrTz81NxPJQ2ZfbrP0SjR', // Fallback to provided password but env is safer
    socket: {
        host: process.env.REDIS_HOST || 'redis-19011.c212.ap-south-1-1.ec2.cloud.redislabs.com',
        port: Number(process.env.REDIS_PORT) || 19011
    }
});

client.on('error', err => console.log('Redis Client Error', err));

// Ensure connection is established (singleton pattern-ish for serverless/Next.js)
let isConnected = false;

export const getRedisClient = async () => {
    if (!isConnected) {
        await client.connect();
        isConnected = true;
    }
    return client;
};
