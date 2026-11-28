// Building frontend has 2 methods:
// 1. Tradational method - BRSS(Backend Server-Side Rendering) rendering(building) fronted in Backend
// 2. Modern method - Single Page Application (by React)

console.log("Web serverni boshlash");
const express = require("express");
const app = express();  // instance of Express
const http = require("http");

// 1: Kirish codes - expressga kirib kelayotgan malumotlarga bogliq codelar yoziladi
app.use(express.static("public"));   // web browserlarga requestlar uchun ochiq folder
app.use(express.json()); // Shu kodni yaxshilab tushuntir! // input datani json formatga almashtirib beradi. cuz client 
// hamda web serverlar orasidagi data json format korinishida boladi
app.use(express.urlencoded({extended: true})); // Shu kodni yaxshilab tushuntir! // bu kodsiz html formdan postqabul qilinadigan datalarni ignore qiladi 


// 2: Session codes

// 3: Views codes - building view(frontend) for BSSR or SSR (Server-Side Rendering)
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing Codes - Routerlar uchun
app.get("/hello", function (req, res){
    res.end("<h1>Hello World! from Steve<h1>");
});

app.get("/gift", function (req, res){
    res.end("<h1>You are in Gift page<h1>");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function (){
    console.log(`The server is running seccessfully on port ${PORT}`);
});