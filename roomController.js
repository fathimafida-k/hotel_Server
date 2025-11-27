const room = require('./roomModel')
exports.addRoomController = async (req, res) => {
  console.log("inside  controller room");

  const { num,name,price,type, amentities,availability,desc}= req.body;

    const image=req.file.filename

  try {
    const newRoom = new room({ num,name,price,type, amentities,availability,desc,image});

    await newRoom.save();
    res.status(200).json(newRoom);
  } catch (err) {
    console.error(err);
    res.status(401).json(err)
  }
}
exports.getRoomController=async(req,res)=>{



  try{
    const getRoom=await room.find()
    res.status(200).json(getRoom)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}
exports.getRoombyIdController=async(req,res)=>{

const {id} = req.params

  try{
    const getOneRoom=await room.findById(id)
    res.status(200).json(getOneRoom)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}
exports.deleteRoomController = async (req, res) => {
  try {
    const { id } = req.params;

     const deleteRoom=await room.findByIdAndDelete({_id:id})
    res.status(200).json(deleteRoom)

 

 
  } catch (err) {
    res.status(401).json(err);
  }
};
