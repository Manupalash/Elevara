const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require("cors")
const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true, 
    legacyHeaders: false,
    message: "Too many requests from this IP, please try again after 15 minutes"
})

const app = express()
app.use(limiter)
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}))
/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")
const userRouter = require("./routes/user.routes")

/* using all routes here */
app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRouter)
app.use("/api/user", userRouter)

/* global error handler */
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

module.exports = app