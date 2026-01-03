const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");
const PORT = process.env.PORT || 5000; // 5000 fallback for local dev
const app = express();
app.use(cors());
app.use(express.json());

// LOCAL MongoDB (FREE)
mongoose.connect("mongodb://127.0.0.1:27017/contactDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/contacts", contactRoutes);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

