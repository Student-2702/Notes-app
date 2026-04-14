import express, { json } from 'express';
import connectDB from "./Config/Dbconnect.js";
import cors from "cors";
import router from "./Routes/generalRoutes.js";

const app = express();
const PORT = 3000;


connectDB();
app.use(json());
app.use(cors());
app.use("/api",router);

app.get('/', (req, res) => {
    res.send('Welcome to the Notes App Server');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});