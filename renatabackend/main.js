const express = require("express")
const app = express()
require("dotenv").config()

const PORT = process.env.PORT

app.get("/", (req,res)=>{

    console.log(req ? req : "No context request received")
    res.send("Server Running successfully")

}
)

app.listen(PORT,()=>{
    console.log(`Aplication runing in port:  ${PORT}`)
})