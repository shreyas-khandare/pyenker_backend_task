const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const initDB = require("./config/initDB");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");


dotenv.config();


const app = express();


// middleware
app.use(cors());

app.use(express.json());   // IMPORTANT


// database
initDB();


// routes
app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/users",
    userRoutes
);


app.get("/", (req,res)=>{

    res.send("Pynker Backend Running");

});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(`Server running on ${PORT}`);

});