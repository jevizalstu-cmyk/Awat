import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("dist")); // serve Tailwind CSS

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <link href="output.css" rel="stylesheet">
      </head>
      <body class="bg-gray-100 flex items-center justify-center h-screen">
        <h1 class="text-4xl text-blue-600 font-bold">Hello Tailwind + Express!</h1>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
