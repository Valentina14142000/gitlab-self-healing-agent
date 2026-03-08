const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.post("/gitlab-webhook", async (req, res) => {

  const event = req.body;

  if (
    event.object_kind === "pipeline" &&
    event.object_attributes.status === "failed"
  ) {
    console.log("Pipeline failed detected");

    const logs = "ModuleNotFoundError: No module named requests";

    const response = await axios.post(
      "http://localhost:5000/analyze",
      { logs }
    );

    console.log("AI suggestion:", response.data);
  }

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Self-Healing Agent running on port 3000");
});
