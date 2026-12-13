const http = require("http");
const fs = require("fs");

const filePath = "D:\\Internship\\1st Day\\my_project\\message.txt";

const PORT = 3002;

const server = http.createServer((req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.write("Error reading file");
        } else {
            res.write(data);
        }
        res.end();
    });
    
});
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
console.log(server.listeners());