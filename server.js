const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// public papkasidagi fayllarni ulash
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Quiz server ishga tushdi: http://localhost:${PORT}`);
});
