const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 4000;

app.get("/", async (req, res) => {
  try {
    const response = await
axios.get("http://192.168.10.10:3000/api/message");
    res.send(`
      <h1>Frontend Service (VM2)</h1>
      <p>Response from Backend:</p>
      <pre>${JSON.stringify(response.data)}</pre>
    `);
  } catch (error) {
    res.send("Error connecting to backend");
  }
});

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});
