const http = require("http"); // HTTP Core Module paketini import qiladi
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://sultanbekgaripjanov_db_user:OOQMXae65lHBpfEd@cluster0.cvszrs5.mongodb.net/Reja?retryWrites=true&w=majority";

mongodb.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}, (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;
        
        const app = require("./app");
        const server = http.createServer(app);
        let PORT = 3000;
        // 3000 — Local development uchun ko‘p ishlatiladigan portlardan biri
        server.listen(PORT, function () {
            console.log(`The server is running seccessfully on port ${PORT}, http://localhost:${PORT}`);
        });
    }
});