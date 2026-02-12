import Room from "../models/room.mjs";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/rooms"); // folder jahan save hoga
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


const getAllRooms = async (req, res) => {

  try {
    const rooms = await Room.find(); // fetch all rooms from DB
    if (rooms.length > 0) {
      res.json({ msg: "Showing all rooms", rooms });
    } else {
      res.status(404).json({ msg: "No rooms found" });
    }
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
const getRoombyId=async (req,res)=>{
   try {
     const id =req.params.id;
     const room= await Room.findOne({_id:id});
if(room){
   res.json({ msg: "Room Found!", room: room }) 
}else{
   res.status(404).json({msg: "no user found"})

   }}catch (error){
      res.status(500).json({msg:error})
   }
}
const addRoom = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("Files:", req.files);

const imagePaths = req.files.map(file => `/uploads/rooms/${file.filename}`);

  const newRoomData = {
  number: req.body.number,
  type: req.body.type.toLowerCase(),
  status: req.body.status?.toLowerCase() || "available",
  price: req.body.price,
  description: req.body.description,
  images: imagePaths, // array of image URLs
};

    const newRoom = new Room(newRoomData);
    const savedRoom = await newRoom.save();

    res.json({ msg: "Room added!", addedRoom: savedRoom });
  } catch (error) {
        console.error("Error in addRoom:", error);
    res.status(500).json({ msg: error.message });
  }
};

 


const editRoom = async (req, res) => {
  try {
    const id = req.params.id; // get room ID from params

    let updatedRoom = {
      number: req.body.number,
      type: req.body.type,
      status: req.body.status,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image,
    };

    const editRoom = await Room.updateOne({ _id: id }, updatedRoom);

    if (editRoom) {
      res.json({ msg: "Room updated!", updatedRoom: updatedRoom });
    } else {
      res.status(404).json({ msg: "Failed to edit room" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const id = req.params.id; // get room ID from params

    const deletedRoom = await Room.deleteOne({ _id: id });

    if (deletedRoom.deletedCount > 0) {
      res.json({ msg: "Room deleted!", deletedRoom });
    } else {
      res.status(404).json({ msg: "Failed to delete room" });
    }
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};



const roomController ={addRoom,editRoom,getAllRooms,deleteRoom,getRoombyId,upload}
export default roomController