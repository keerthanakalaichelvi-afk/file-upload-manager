// File: backend/server.js
const http = require("http");
const fs = require("fs");
const path = require("path");
const formidable = require("formidable");

const uploadDir = path.join(__dirname, "uploads");

// Create uploads folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const server = http.createServer((req, res) => {
  // Allow CORS (for frontend to connect)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Route: Upload file
  if (req.url === "/upload" && req.method.toLowerCase() === "post") {
    const form = new formidable.IncomingForm();
    form.uploadDir = uploadDir;
    form.keepExtensions = true;

    form.parse(req, (err, fields, files) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Upload failed" }));
        return;
      }

      const file = files.file[0];
      const oldPath = file.filepath;
      const newPath = path.join(uploadDir, file.originalFilename);

      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Error saving file" }));
          return;
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "File uploaded successfully!" }));
      });
    });
  }

  // Route: Get all uploaded files
  else if (req.url === "/files" && req.method.toLowerCase() === "get") {
    fs.readdir(uploadDir, (err, files) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Unable to read files" }));
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(files));
    });
  }

  // Route: Serve uploaded files
  else if (req.url.startsWith("/uploads/")) {
    const filePath = path.join(__dirname, req.url);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("File not found");
        return;
      }

      res.writeHead(200);
      res.end(data);
    });
  }

  // Default route
  else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Node.js File Upload Manager Backend Running...");
  }
});

const PORT = 5000;
server.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

