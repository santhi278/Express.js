var express = require("express")
var app = express()
app.use(express.json())
app.set("view engine","ejs")

var middleWare = function(req,res,next){
    console.log("THE MIDDLEWRE IS RUNNING");
    if(req.body == " "){
        res.status(501)
    }else{
        next()
    }
}
app.use(middleWare)

var products = [
    {
        id : "1",
        device : "Apple"
    },{
        id : "2",
        device : "MacBook"
    },{
        id : "3",
        device : "Redmi"
    },{
        id : "4",
        device : "iPhone"
    },{
        id : "5",
        device : "vivo"
    },{
        id : "6",
        device : "POCO"
    },{
        id : "7",
        device : "Lenovo"
    },{
        id : "8",
        device : "Jio"
    }
]


app.get("/",(req,res)=>{
    res.send("I AM THE MAIN PAGE")
})
app.get("/products",(req,res)=>{
    res.json(products)
})
app.get("/products/:id",(req,res)=>{
    var productsId = parseInt(req.params.id)
    var myProduct = products.find(item=> item.id == productsId)
    if(myProduct){
        res.json(myProduct)
    }else{
        res.status(401).json({message : "PRODUCTS NOT FOUND"})
    }
})
app.post("/products",(req,res)=>{
    var newProducts = {
        id : products.length+1,
        device : req.body.device
    }
    products.push(newProducts)
    res.status(200).json(newProducts)
})
var array = ["apple","banana","grapes"]
app.get("/home",(req,res)=>{
     res.render("home",{myArray : array})
})
var port = 3030
app.listen(port,()=>{
    console.log("THE SERVER IS RUNNING");
    
})
