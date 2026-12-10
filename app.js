console.log("Web serverni boshlash");
const express = require("express");
const app = express();  // instance of Express => calling Express function
const fs = require("fs");

// MongoDB ni chaqirish
const db = require("./server").db();
// to delete an element from database
const mongodb = require("mongodb");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data)
    }
});

// 1: Kirish codes - expressga kirib kelayotgan malumotlarga bogliq codelar yoziladi

app.use(express.static("public"));   // web browserlarga requestlar uchun ochiq folder
// Static files — Backend (Server) tomonidan har bir Request uchun qayta yaratilmaydigan, tayyor fayllar

app.use(express.json());  // input datani json formatga almashtirib beradi. 
// cuz client hamda web serverlar orasidagi data json format korinishida boladi
// HTTP Request orqali kelgan ma'lumot dastlab Request Body ichida xom (raw) ma'lumot sifatida bo‘ladi.
// Express ushbu ma'lumotni avtomatik ravishda JavaScript obyektiga aylantirib berishi uchun express.json() ishlatiladi.

app.use(express.urlencoded({ extended: true })); // bu kodsiz html formdan post qabul qilinadigan datalarni ignore qiladi 


// 2: Session codes

/* Session — foydalanuvchining Server bilan bo‘lgan vaqtinchalik holati 
va ma'lumotlarini saqlash usuli.
Masalan:
- User login qildi.
- Server uning login qilganini eslab qoladi.
- User boshqa sahifaga o‘tsa ham login holati saqlanadi.
Session orqali quyidagilarni boshqarish mumkin:
- Login holati.
- User ID.
- Shopping cart.
- User preferences. */

// 3: Views codes - building view(frontend) for BSSR or SSR (Server-Side Rendering)
app.set("views", "views");
// Express'ga HTML sahifalarni yaratish uchun ishlatiladigan template fayllar 
// qaysi papkada joylashganini bildiradi. 1)"views" — sozlama nomi 2) "views" — papka nomi

app.set("view engine", "ejs");
// Express'ga View yaratishda EJS template engine'dan foydalanishni aytadi


// 4: Routing Codes - Routerlar uchun
// Routing — Browserdan kelgan Request qaysi URL manzilga yuborilganiga qarab
// qanday javob qaytarishni belgilaydi.
// app.get("/hello", function (req, res){
//     res.end("<h1>Hello World! from Steve</h1>");
// });

// app.get("/gift", function (req, res){
//     res.end("<h1>You are in Gift page</h1>");
// });
app.post("/create-item", (req, res) => {
    console.log("user entered: /create-item");
    console.log(req.body);
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
        console.log(data.ops);
        res.json(data.ops[0]);
    });
});
// bu yerda biz app.post() orqali POST request uchun route yaratib,
// request keladigan manzilni qoydik: "/create-item"
// console.log(req.body) —> kelgan ma'lumotni terminalda ko‘rsatadi
// res.json() — JSON formatida javob qaytaradi

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne(
        { _id: new mongodb.ObjectID(id) },
        function (err, data) {
            res.json({ state: "succes" });
        }
    );
});

app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log(data);
    db.collection("plans").findOneAndUpdate(
        { _id: new mongodb.ObjectId(data.id) },
        { $set: { reja: data.new_input } },
        function (err, data) {
            res.json({ state: "success" });
        }
    );
});

app.post("/delete-all", (req, res) => {
    if (req.body.delete_all) {
        db.collection("plans").deleteMany(function () {
            res.json({ state: "hamma rejalar ochirildi" });
        });
    }
});

app.get("/", function (req, res) {
    console.log("user entered: /");
    db.collection("plans")
        .find()
        .toArray((err, data) => {
            if (err) {
                console.log(err);
                res.end("smth went wrong");
            } else {
                res.render("reja", { items: data });
            }
        })
});
// res.render("harid") — Express'ga views papkasidagi harid.ejs faylini render qilib, foydalanuvchiga yuboradi
// Ya'ni foydalanuvchi saytga kirganda HTML sahifa (harid.ejs) ko‘rinadi

module.exports = app;