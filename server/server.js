const express = require('express')
const cors = require("cors");
const db = require("./db")
const app = express()

app.use(cors());
app.use(express.json())

app.get("/products",(req,res)=>{
try{
    const statement = db.prepare(`SELECT * FROM Products`)
    const products = statement.all()
    return res.status(200).json(products)
}
catch(error){
    return res.status(500).json({error : error.message})
}
})

app.get("/products/:id",(req,res)=>{
try{
        const id = Number(req.params.id)
        if (Number.isNaN(id)){
            return res.status(400).json({error: "Invalid ID"})
        }
        const statement = db.prepare(`SELECT * FROM Products WHERE id = ?`)
        const product = statement.get(id)
        if (!product){
             return res.status(404).json({error: "Product Not Found"})
        }
        return res.status(200).json(product)
}
catch(error){
    return res.status(500).json({
        error : error.message
    })
}
})

app.post("/products",(req,res)=>{
try{
        const {name, category, price , quantity} = req.body
    if(typeof name ==="string"
         && typeof category ==="string"
         && typeof price ==="number" 
         && typeof quantity ==="number" 
         && name.trim() !== "" 
         && category.trim() !== ""
         && price >= 0 
         && quantity >= 0){
        const statement = db.prepare(`INSERT INTO Products (name ,category ,price, quantity) 
                                     VALUES(?,?,?,?)`
    )
        statement.run(name,category,price,quantity);
        return res.status(201).json({message: "Product Added Successfully"})
    }
    return res.status(400).json({error: "Enter a Valid Data"})
}
catch(error){
    return res.status(500).json({error : error.message})
} 
})

app.put("/products/:id",(req,res)=>{
try{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        return res.status(400).json({error: "Invalid ID"})
    }
    const check = db.prepare(`SELECT * FROM Products WHERE id = ?`)
    const product = check.get(id)
    if(! product){
        return res.status(404).json({error: "NOT FOUND"})
    }
    const {name , category ,price ,quantity} = req.body
    if(typeof name ==="string"
         && typeof category ==="string"
         && typeof price ==="number" 
         && typeof quantity ==="number" 
         && name.trim() !== "" 
         && category.trim() !== ""
         && price >= 0 
         && quantity >= 0
         ){
            const statement = db.prepare(
                `UPDATE Products SET name = ? , category = ? , price = ? , quantity = ? WHERE id = ? `
            )
            statement.run(name,category,price,quantity,id)
        
            return res.status(200).json({message:"Product Updated Successfully"})

        }
    return res.status(400).json({error: "Enter a Valid Data"})
}
catch(error){
    return res.status(500).json({error :error.message})
}
})

app.delete("/products/:id",(req,res)=>{
try{
    const id = Number(req.params.id)
    if(Number.isNaN(id)){
        return res.status(400).json({error:"ID Is Not Valid"})
    }
    const check = db.prepare(`SELECT * FROM Products WHERE id = ?`)
    const product = check.get(id)
    if(! product){
        return res.status(404).json({error: "NOT FOUND"})
    }
    const statement = db.prepare(`
        DELETE FROM Products WHERE id =?`)
    statement.run(id)
    return res.status(200).json({message: "Product Deleted Successfully"})
}
catch(error){
    return res.status(500).json({error : error.message})
}
})

app.listen(3000,()=>{
    console.log("Server is Running")
})