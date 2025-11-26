const rateLimit = require("express-rate-limit");
const globalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,     //   m1inutes × 60 seconds per minute × 1000 milliseconds per second = 900,000 milliseconds
    max: 5, //Max 5 requests allowed for each IP in that window.


    //standardHeaders and legacyHeaders are predefined options provided by the express-rate-limit library. 
    //They are NOT custom variables. They are specific configuration properties inside the rateLimit() function.
    //It adds special HTTP headers in the API response that contain info like:
    //RateLimit-Limit	Total allowed requests in the time window
    //RateLimit-Remaining	How many requests are still allowed
    //RateLimit-Reset	Seconds left before the limit resets
    //standardHeaders: true allows the server to inform the frontend about rate limit status 
    standardHeaders: true,

    //Legacy headers follow the old method of sending rate limit information
    //Standard headers follow the new method recommended by HTTP RFC
    legacyHeaders: false,
    message: {
        status: 429,
        error: "Too many requests , please try again later"
    }
})

const strictLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 429,
        error: "Too many attempts for this endpoint. Try again later"
    }
})


module.exports = {
    globalLimiter,
    strictLimiter
}