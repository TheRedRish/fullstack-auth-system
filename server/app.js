import 'dotenv/config';
import express from 'express'

const app = express();

app.use(express.json());

import session from 'express-session';

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

import cors from 'cors';

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


// --------------------------------------
// ROUTES
// --------------------------------------

app.get('/', (req, res) => {
    res.send('Hello from the server!')
})

app.get("/test", (req, res) => {
    res.json({ msg: "ok" });
});

import loginRouter from './routers/login/loginRouter.js'
app.use(loginRouter);

app.use((req, res, next) => {
    res.on("finish", () => {
        console.log("Response code:", res.statusCode, "Sent?", res.headersSent);
    });
    next();
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})