import http, { IncomingMessage, ServerResponse } from "http";
import fs from "fs";
import os from "os";

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    const text = "Hello World";
    const newText = os.freemem() / 1024 / 1024;

    if (req.url === "/" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("content-type", "text/plain");
      res.write(`${text}`);
      res.end();
      fs.appendFile(
        "message.txt",
        text + "\n",
        "utf8",
        (err: NodeJS.ErrnoException | null) => {
          if (err) {
            res.statusCode = 500;
            res.setHeader("content-type", "text/plain");
            res.write(`Error saving ${err.code} - ${err.message}`);
            res.end();
          }
        }
      );
    } else if (req.url === "/append" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("content-type", "text/plain");
      res.write(`${newText}`);
      res.end();

      fs.appendFile(
        "message.txt",
        newText + "\n",
        "utf8",
        (err: NodeJS.ErrnoException | null) => {
          if (err) {
            res.statusCode = 500;
            res.setHeader("content-type", "text/plain");
            res.write(`Error saving ${err.code} - ${err.message}`);
            res.end();
          }
        }
      );
    } else if (req.url === "/rename" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("content-type", "text/plain");
      res.write(`${newText}`);
      res.end();
      fs.rename(
        "./message.txt",
        "./newmessage.txt",
        (err: NodeJS.ErrnoException | null) => {
          if (err) {
            res.statusCode = 500;
            res.setHeader("content-type", "text/plain");
            res.write(`Error saving ${err.code} - ${err.message}`);
            res.end();
          }
        }
      );
    } else if (req.url === "/delete" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("content-type", "text/plain");
      res.write("deleted");
      res.end();
      fs.unlink("newmessage.txt", (err: NodeJS.ErrnoException | null) => {
        if (err) {
          res.statusCode = 500;
          res.setHeader("content-type", "text/plain");
          res.write(`Error saving ${err.code} - ${err.message}`);
          res.end();
        }
      });
    } else {
      res.statusCode = 404;
      res.setHeader("content-type", "text/plain");
      res.write("page not found");
      res.end();
    }
  }
);
server.listen(3500, () => {
  console.log("server http://localhost:3500");
});
