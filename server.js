const express=require('express');
const app=express();
const Router=require('./Routes/route');
app.use(express.json());
app.use(Router);

app.listen(5000,()=>{
    console.log("listening port at 5000");
})
