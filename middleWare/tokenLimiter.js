// Importing the main rate-limiting library 
// This library decides:
// How many requests allowed?
// How fast tokens refill?
// When to block user?

const rateLimit = require("express-rate-limit");




//RedisStore → stores token info in Redis
//  This defines WHERE to store token counters
//  This plugin connects express-rate-limit → Redis
//  Think of RedisStore like:
// “Where should I save number of remaining tokens for each user/IP?”
const { RedisStore } = require("rate-limit-redis");




// redis = Redis library we installed using npm
// We import a function named createClient from that library
// This function is used to create a Redis connection object
// redis → node client to connect with Redis server
const { createClient } = require("redis");





//Connect to Redis server



// redisClient :- A connection object used to talk to Redis server\
// createClient({...}) :- Creates connection settings
// url: "redis://localhost:6379" :- Tells where Redis server is running
const redisClient = createClient({
  url: "redis://localhost:6379"
});


redisClient.connect();
const tokenBucketLimiter = rateLimit({

  // store :-  Where rate limit data will be stored
  // new RedisStore() :- Use Redis as storage
  //sendCommand :- Function to talk to Redis server   What does sendCommand do?

  //Redis works by commands like:
  //GET remainingTokens
  //DECR remainingTokens
  //EXPIRE remainingTokens 60
  //SET remainingTokens 
  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args),
  }),


  //  Bucket contains 10 tokens maximum
  //  Each token = 1 request allowed
  //  Every request removes 1 token from bucket

  max: 3, // max tokens in bucket

  // tokens will regenerate/reset every 1 minute.
  windowMs: 20 * 1000, // refill interval (1 per 6 sec)

  // Show modern rate-limit info in response headers (ex: remaining      tokens, reset time)
  standardHeaders: true,


  // Do not show old deprecated rate-limit headers
  legacyHeaders: false,
  message: {
    status: 429,
    error: "Too many requests! Tokens finished."
  }
});

module.exports = tokenBucketLimiter;
