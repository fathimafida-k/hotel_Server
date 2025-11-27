const admin = require('./adminModel')
const jwt = require("jsonwebtoken")

exports.registerController=async(req,res)=>{
   const { email, password} = req.body;
   console.log(req.body);
   

    try {
   
        const existingUser = await admin.findOne({ email });

        if (existingUser) {
            return res.status(400).json("Email already registered");
        }

   
      

        const newUser = new admin({
      
            email,
            password
      
        });

        await newUser.save();

        res.status(200).json(newUser);

    } catch (err) {
        console.error(err);
        res.status(500).json("Internal Server Error");
    }


}

exports.loginController=async(req,res)=>{

    console.log(req.body);
    
    const {email,password} = req.body
    try{
     
    const existingUser = await admin.findOne({email,password})
  
    if(existingUser){
      
      


        const token = jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)
         res.status(200).json({user:existingUser,token})
 

   
    }
    else{
        res.status(404).json("Incorrect email or password")
    }
    }
    catch(err){
           res.status(401).json(err)
    }
}