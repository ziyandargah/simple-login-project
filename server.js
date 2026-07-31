const express = require ("express");
const path = require ("path");
const app = express();

//CSS and JS
app.use("/css", express.static(path.join(_dirname,"css")));
app.use("/js", express.static(path.join(_dirname,"js")) );

// Homepage
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"views","home.html"));
});

//Loginpage
app.get("/login",(req,res)=>{
    res.sendFile(path.join(__dirname,"views","login.html"));
});

//Signup page
app.get("/signup",(req,res)=>{
    res.sendFile(path.join(_dirname,"views","signup.html"));
});

//API
app.get("/api/students",(req,res)=>{
    res.json({
        id:1,
        name:"Mubarak",
        course:"phyton"
    });
});

app.listen(5000,()=>{
    console.log("Server Running on Port 5000");
});