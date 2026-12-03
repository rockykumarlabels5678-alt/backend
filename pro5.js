const express=require("express");

const app=express();

app.use(express.json());

let products=[
    {id:1,name:"laptop",price:50000},
    {id:2,name:"Mobile",price:20000},
    {id:3,name:"Headphones",price:2000},
];

app.get("/products",(req,res)=>{
    res.json(products);
});

app.post("/products",(req,res)=>{
    const product=req.body;

    products.push(product);

    res.status(201).json({
        message:"Product added succesfully",
        product:product
    });
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});
