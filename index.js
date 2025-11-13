const express=require("express")
const mongoose=require('mongoose')
const dotenv = require("dotenv");
dotenv.config();

mongoose.connect(process.env.MONGO_URI)

const cors=require("cors")
const EmployeeModel=require('./model/Employee')
const app=express()
app.use(express.json())
app.use(cors())
app.use(cors({ origin: "https://your-frontend.netlify.app" }));

mongoose.connect(process.env.MONGO_URI)
app.post('/register',(req,res)=>{
  
    EmployeeModel.create(req.body)
    .then(employees=>res.json(employees))

    .catch(err=>res.json(err))

})
app.post('/login',(req,res)=>{
    const {email,password}=req.body;
    EmployeeModel.findOne({email:email})
    .then(user=>{
        if(user.password===password)
        {
            res.json("success");
        }
        else(user.password===password)
            {
                res.json("incorrect password");
            }
    })


})

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
