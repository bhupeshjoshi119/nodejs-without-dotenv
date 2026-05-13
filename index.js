import express from 'express';
import {loadEnvFile} from 'node:process';

process.loadEnvFile();

const PORT=process.env.PORT;

const app=express()

app.get('/',(req,res)=>{
    res.send("Hello , how are you?")
})

app.get('/about',(req,res)=>{
    res.send("Hello , what about you?")
})

app.get('/contact',(req,res)=>{
    res.send("Hello , you can contact me:12345?")
})

app.listen(PORT,()=>{
    console.log(`App is running at ${PORT}`)
})