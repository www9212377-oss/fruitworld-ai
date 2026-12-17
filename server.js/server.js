const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>عالم الفواكه AI</title>
      </head>
      <body style="background:#111;color:white;text-align:center;font-family:Arial;padding:50px">
        <h1>🍎 عالم الفواكه AI</h1>
        <h2>مرحباً بك في عالم الإبداع!</h2>
        <p>منصتك لصناعة تصاميم الذكاء الاصطناعي</p>
      </body>
    </html>
  `);
});

app.listen(process.env.PORT || 3000);
