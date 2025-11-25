const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();
const app = express();

// allow all origins (dev). In production replace with specific origin list.
const corsHandler = cors({origin: true});

// respond to preflight requests for every route
app.options("*", corsHandler);

app.use(express.json({limit: "64kb"}));

/**
 * Validate incoming waitlist data
 * @param {any} body
 * @return {string[]}
 */
function validate(body) {
  const errors = [];
  if (!body) {
    errors.push("Missing body");
    return errors;
  }
  const name = (body.name || "").toString().trim();
  const phone = (body.phone || "").toString().trim();
  const pincode = (body.pincode || "").toString().trim();
  const variety = (body.variety || "").toString().trim();

  if (!name || name.length < 2) errors.push("Invalid name");
  if (!/^\d{10}$/.test(phone)) errors.push("Invalid phone (10 digits)");
  if (!/^\d{6}$/.test(pincode)) errors.push("Invalid pincode (6 digits)");
  if (!variety) errors.push("Missing variety");

  return errors;
}

app.post("/", (req, res) => {
  corsHandler(req, res, async () => {
    try {
      if (req.method !== "POST") {
        return res.status(405).send({error: "Only POST allowed"});
      }

      const errors = validate(req.body);
      if (errors.length) return res.status(400).send({ok: false, errors});

      const payload = {
        name: req.body.name.trim(),
        phone: req.body.phone.trim(),
        pincode: req.body.pincode.trim(),
        variety: req.body.variety.trim(),
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        ip: req.headers["x-forwarded-for"] || req.ip || null,
        agent: req.headers["user-agent"] || "",
      };

      const ref = await db.collection("waitlist").add(payload);
      const snap = await ref.get();
      const data = snap.data() || {};

      if (data.createdAt && data.createdAt.toDate) {
        data.createdAt = data.createdAt.toDate().toISOString();
      }

      return res.status(201).send({ok: true, id: ref.id, data});
    } catch (err) {
      console.error("Waitlist Error:", err);
      return res.status(500).send({ok: false, error: "internal_error"});
    }
  });
});

// Export exactly this name (this is the URL suffix)
exports.addWaitlist = functions.https.onRequest(app);
