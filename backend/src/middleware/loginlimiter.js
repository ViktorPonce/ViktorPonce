import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit(
    {
        windowsMs: 15 * 60 * 1000, //Duration: 15 Mins
        max: 3, //Max 3 attempts
        standardHeaders: true, //Send current standard rate limit headers
        legacyHeaders: false, //Do not send older and depreciated X=rateLimit
        skipSuccessfulRequests: true,
        message: {
            error: "Too many failed attempts to login. Try again after 15 minutes."
        }
    },
);
