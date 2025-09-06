const express=require('express');
const{connectDb} =require('./config/connectDB');
const path = require('path');
const {mongoose} = require('mongoose')
require('dotenv').config()
const app =express();

app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '/public')));
app.set('json spaces',2)

connectDb()

mongoose.connection.once('connected',()=>{
    console.log("mongodb conected.....");
    app.listen(process.env.PORT, () => 
  console.log('Server is running ...........'))

})
mongoose.connection.on('error',(err)=>{
    console.log(err);
})

module.exports={app}
