const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();

app.use(cors());

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "YOUR_FIREBASE_DATABASE_URL"
});

const db = admin.database();

app.post("/on", async (req, res) => {

  await db.ref("relay").set("ON");

  res.send("Relay ON");
});

app.post("/off", async (req, res) => {

  await db.ref("relay").set("OFF");

  res.send("Relay OFF");
});

app.listen(3000, () => {
  console.log("Server running");
});