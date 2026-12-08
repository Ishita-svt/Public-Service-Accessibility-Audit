const express=require('express');
const path=require('path');
const app=express();
app.use(express.static(path.join(__dirname,'../client')));
app.get('/api/services',(req,res)=>res.json(['Birth certificate','Passport','Driving licence']));
app.listen(3000,()=>console.log('http://localhost:3000'));
