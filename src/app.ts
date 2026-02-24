import express from 'express'
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

app.get("/initial", (req,res) => {
    res.send("Initial route!");
});

export default app;

