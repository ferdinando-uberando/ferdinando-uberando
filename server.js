const express = require("express");
const twilio = require("twilio");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DEINE TWILIO DATEN
const accountSid =
"AC32a4a13c1f093063f922a64101dff085";

const authToken =
"6c43db05f692c33a860a82283f7d871f";

const client =
twilio(accountSid, authToken);

app.post("/taxi", async (req, res) => {

  try {

    const { name, ort } = req.body;

    await client.messages.create({

      body:
`🚕 Neue Taxianfrage

Name: ${name}
Standort: ${ort}`,

      from: "+17015047062",
      to: "+491704713876"

    });

    res.json({
      success: true
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      error: "SMS Fehler"
    });

  }

});

app.listen(3000, () => {
  console.log(
    "🚕 Server läuft auf Port 3000"
  );
});
