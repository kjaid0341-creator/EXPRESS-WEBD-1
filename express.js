let express=require("express");
// console.log(express);
let app=express();
// console.log(x);

app.get("/",(req,res)=>{
    console.log("prince jjn...");
    res.send("client ko bhej diya yaar...")
})

app.get("/payment",(req,res)=>{
    console.log("serversible rendering...");
    res.send("payment completed...")
})

app.listen(3000);

