import express from "express";

const app= express();

const userData = [{
    id: 101 ,
    name: "abc" ,
    email: "abc@gmail.com"
}  
];
app.get("/msg", (req, res) => {
    res.status(200).json({userData});
});
app.get("/user", (req, res) => {
    res.status(200).json({userData});
});
app.post("/user",(req,res) =>{
    res.status(200).json(userData);
});
app.put("/edit/;id")
app.listen(3000, () =>{
    console.log("server running on http://localhost:3000");
});