import User from "../models/user.mjs";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import  nodemailer from "nodemailer"

const getAllUsers=async (req,res)=>{
    try {
        const users = await User.find();
        if(users.length > 0){
            res.json({msg: "showing our users!", users:users})
        }else{
            res.status(404).json({msg:"no user found"})
        }
        }catch (error){
            res.status(500).json({msg:error})
        }
}

const getUserById=async (req,res)=>{
   try {
     const id =req.params.id;
     const user= await User.findOne({_id:id});
   if(user){
   res.json({msg: "User Found!", users:user})
}else{
   res.status(404).json({msg: "no user found"})

   }}catch (error){
      res.status(500).json({msg:error})
   }
}

 const editUser = async (req, res) => {
  const { id } = req.params;

  try {
    // Construct updated object based on request body
    const updatedUser = {
      username: req.body.username,
      email: req.body.email,
      role: req.body.role,          // guest, staff, etc.
      phone: req.body.phone,
      address: req.body.address,
      salary: req.body.salary || 0,
      shiftTiming: req.body.shiftTiming || "Morning",
      joiningDate: req.body.joiningDate, 
      isVerified: req.body.isVerified,
      isActive: req.body.isActive,
    };
 // ✅ agar password bhi bheja gaya hai to hash karo
    if (req.body.password && req.body.password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(req.body.password, 15);
      updatedUser.password = hashedPassword;
    } 
    
    const result = await User.updateOne({ _id: id }, updatedUser);

    if (result.modifiedCount > 0) {
      const updated = await User.findById(id); // return updated user
      res.json({ msg: "User updated!", user: updated });
    } else {
      res.status(404).json({ msg: "Failed to edit user" });
    }
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

 const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
//Registration / Signup
const Signup =async(req,res)=>{
    try{
        const checkUser = await User.findOne({email:req.body.email});
        if(checkUser){
            res.json({msg:"user already exsits"})
        }else{
            bcrypt.hash(req.body.password , 15).then (async function (hash){
                const newUser = new User({
                    username: req.body.username,
                    email:req.body.email,
                    role:req.body.role,
                    password:hash,
                    profilePicture:req.body.profilePicture
                })
                const addUser= await User.insertOne(newUser);
                if(addUser){
                    res.json ({msg:"signup successsfull", user: addUser})
                }else{
                    res.status(400).json({error:"failed to register user right now..!"})
                }
            });
        }
    }catch(error){
        res.status(500).json({msg:error})
    }
}

//Login
let Login= async(req,res)=>{
    const checkUser = await User.findOne({email:req.body.email});

    if(!checkUser){
        res.json({msg:"User does not exists.Please register first"}).status(200);
    }else{
        const match = await bcrypt.compare(req.body.password, checkUser.password);

        if(match){
            const token= await jwt.sign({email:checkUser.email,role:checkUser.role},process.env.JWT_SECRET,{expiresIn:'2h'})

            res.json({msg:"User Logged In succesfully", user: checkUser, token:token}).status(200);
        }
        else 
        {
            res.json({msg:"invalid credentials"}).status(400);
        }
    };
}

 


//auth
const auth = async (req,res,next) => {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || authHeader.startsWith('Bearer')){
            return res.status(401).json({msg:'Authorization token missing or mailformed'});
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        console.log(decoded)
        next();
    }catch(error)
    {
        console.error(error);
        res.status(401).json ({msg : 'Invalid or expired token'});
    }
}






 const ChangeActivationStatus = async (req, res) => {
  try {
    const { userId, newStatus } = req.params;
    // convert string to boolean
    const isActive = newStatus === "true";

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true }
    );

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({ msg: "Status updated", isActive: user.isActive });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to update status" });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const query = req.query.query || "";

    if (!query.trim()) {
      return res.json([]); // avoid full collection fetch
    }

    const users = await User.find({
      role: "guest", // only guests (if your schema has role)
      $or: [
        { username: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ]
    }).limit(10);

    res.json(users);
  } catch (error) {
    console.error("Search Users Error:", error.message);
    res.status(500).json({ msg: "Server error while searching users" });
  }
};




const userController ={getAllUsers,Signup,Login,auth,ChangeActivationStatus,getUserById,editUser,deleteUser,searchUsers}
export default userController