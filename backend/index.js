import express from 'express' ; 
import cors from 'cors' ;
const puppeteer = require("puppeteer"); 
const app = express() ; 


app.use(cors({
    origin :"*"
}))
app.get('/' , (req , res) =>{
    res.send("Server is working properly") ; 
})
app.get('/process' , (req , res) =>{
    res.send("Server is working properly") ;

})

app.listen(8080 , ()=>{
    console.log("Server is Listning On post 8080") ; 
})