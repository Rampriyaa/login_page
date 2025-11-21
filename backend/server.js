const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

const serviceAccount = require("./AccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

app.post("/verifyToken", async (req, res) => {
  const { token } = req.body;

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    console.log("USER VERIFIED:", decoded.email);

    res.json({ message: "Token Valid", user: decoded });
  } catch (err) {
    res.status(401).json({ error: "Invalid Token" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
