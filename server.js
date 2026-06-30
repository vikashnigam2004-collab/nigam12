const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/authRoures");
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
.then(()=>console.log("DB Conected Successfully"))
.catch((err)=>{console.log("Unable to connect DB", err)})

app.use("/api/auth",authRoutes);

const PORT = process.env




