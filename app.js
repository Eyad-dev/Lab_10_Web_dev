const express = require('express');
const app = express();

const port = process.env.PORT || 5000;


app.listen(port, "0.0.0.0", () =>
console.log(`We can hear you Apollo on ${port}`))