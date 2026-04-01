const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// DB connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// Models
const Member = mongoose.model("Member", {
  name: String,
  relation: String,
  age: Number
});

const Medicine = mongoose.model("Medicine", {
  name: String,
  dosage: String,
  frequency: String,
  memberId: String,
  expiryDate: Date
});

const Log = mongoose.model("Log", {
  medicineId: String,
  date: String,
  status: String,
  takenAt: Date
});

// Routes

app.post("/add-member", async (req, res) => {
  await Member.create(req.body);
  res.send("Member Added");
});

app.get("/members", async (req, res) => {
  res.json(await Member.find());
});

app.post("/add-medicine", async (req, res) => {
  await Medicine.create(req.body);
  res.send("Medicine Added");
});

app.get("/medicines", async (req, res) => {
  res.json(await Medicine.find());
});

app.post("/mark-taken", async (req, res) => {
  await Log.create({
    medicineId: req.body.medicineId,
    date: new Date().toDateString(),
    status: "taken",
    takenAt: new Date()
  });
  res.send("Taken");
});

// 🔥 DELETE ROUTE
app.delete("/delete-medicine/:id", async (req, res) => {
  await Medicine.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5000, () => console.log("Running on 5000"));