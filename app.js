
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end("<h1>Hello! My First DevOps Project is Working!</h1>");
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
