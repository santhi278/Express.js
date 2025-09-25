// var express = require("express")
// var app = express()
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     }
// ]
// app.get("/",(req,res)=>{
//     res.send("I AM MAIN PAGE")
// })

// app.get("/products",(req,res)=>{
//     res.json(products);
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct = products.find(items=> items.id == myProductId)
//     if(myProduct){
//         res.json(products)
//     }else{
//         res.status(404),json({message : "cannot find the products"})
//     }
// })
// var port = 2090
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })
// var express = require("express")
// var app = express()
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     }
// ]
// app.get("/",(req,res)=>{
//     res.send("I AM THE MAIN PAGE")
// })
// app.get("products",(req,res)=>{
//     res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct = products.find(item=> item.id == myProductId)
//     if(myProduct){
//         res.json(myProduct)
//     }else{
//         res.status(404),express.json({message : "PRODUCTS CANNOT FOUND"})
//     }
// })
// var port = 9090
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })
// var express = require("express")
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     }
// ]
// var app = express()
// app.get("/",(req,res)=>{
//     res.send("I AM MAIN PAGE")
// })
// app.get("/products",(req,res)=>{
//     res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//    var myProductId = parseInt(req.params.id)
//    var myProduct = products.find(item=> item.id == myProductId)
//    if(myProduct){
//     res.json(myProduct)
//    }else{
//     res.status(404),json({message : "product cannot found"})
//    }
// })
// var port = 5099
// app.listen(port,()=>{
//     console.log("the server is running");
    
// })
// var express = require("express")
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     }
// ]
// var app = express()
// app.get("/",(req,res)=>{
//     res.send("I AM THE MAIN PAGE")
// })
// app.get("/products",(req,res)=>{
//     res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct = products.find(item=> item.id == myProductId)
//     if(myProduct){
//         res.json(myProduct)
//     }else{
//         res.status(404),json({message : "THE PRODUCT NOT FOUND"})
//     }
// })
// var port = 9090
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })
// var express = require("express")
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     },{
//         id : "9",
//         device : "oppo"
//     },{
//         id : "10",
//         device : "samsung"
//     }
// ]
// var app = express()
// app.get("/",(req,res)=>{
//     res.send("I AM THE MAIN PAGE")
// })
// app.get("/products",(req,res)=>{
//    res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct = products.find(item=> item.id == myProductId)
//     if(myProduct){
//         res.json(myProduct)
//     }else{
//         res.status(404),json({message : "PRODUCT NOT FOUND"})
//     }
// })
// var port = 6060
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })
// var express = require("express")
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     },{
//         id : "9",
//         device : "oppo"
//     },{
//         id : "10",
//         device : "samsung"
//     }
// ]
// var app = express()
// app.get("/",(req,res)=>{
//     res.send("I AM THE MAIN PAGE")
// })
// app.get("/products",(req,res)=>{
//     res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct  = products.find(item=> item.id == myProductId)
//     if(myProduct){
//         res.json(myProduct)
//     }else{
//         res.status(404),json({message : "THE PRODUCT NOT FOUND"})
//     }

// })
// var port = 9080
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })

// var express = require("express")
// var products = [
//     {
//         id : "1",
//         device : "Apple"
//     },{
//         id : "2",
//         device : "MacBook"
//     },{
//         id : "3",
//         device : "Redmi"
//     },{
//         id : "4",
//         device : "iPhone"
//     },{
//         id : "5",
//         device : "vivo"
//     },{
//         id : "6",
//         device : "POCO"
//     },{
//         id : "7",
//         device : "Lenovo"
//     },{
//         id : "8",
//         device : "Jio"
//     },{
//         id : "9",
//         device : "oppo"
//     },{
//         id : "10",
//         device : "samsung"
//     }
// ]
// var app = express()
// app.get("/",(req,res)=>{
//     res.send("I AM THE MAIN PAGE")
// })
// app.get("/products",(req,res)=>{
//     res.json(products)
// })
// app.get("/products/:id",(req,res)=>{
//     var myProductId = parseInt(req.params.id)
//     var myProduct = products.find(item=> item.id == myProductId)
//     if(myProductId){
//         res.json(myProduct)
//     }else{
//         res.status(404),json({message : "THE PRODUCT NOT FOUND"})
//     }
// })
// var port = 8090
// app.listen(port,()=>{
//     console.log("THE SERVER IS RUNNING");
    
// })
