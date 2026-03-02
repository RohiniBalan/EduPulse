import sessionModel from "../model/sessionModel.js";

export const startSession = async (req, res) =>{
    try{
        const {classId} = req.body;
        const teacherId = req.user.id;
        if(!classId){
            return res.status(400).json({success: false, message:"ClassID is required"});
        }
        const existingClassId = await sessionModel.findOne({classId, isActive: true});
        if(existingClassId) {
            return res.status(400).json({success:false, message:"Session already active for this class"})
        }
        const session = await sessionModel.create({
            classId,
            teacherId,
            startTime: new Date(),
            isActive: true
        });
        return res.json({success: true, message:"Session started successfully", session});
    }
    catch(error){
        return res.status(500).json({success:false, message:error.message})
    }
}

export const endSession = async (req, res) =>{
    try{
        const {sessionId} = req.params;
        const  session = await sessionModel.findById(sessionId);
        if(!session){
            return res.status(404).json({success:false, message:"Session not found"});
        }
        session.isActive = false;
        session.endSession = new Date();
        await session.save();

        const io = req.app.get("io");
        io.to(sessionId).emit("session-ended");

        return res.status(200).json({success:true, message:"Session ended successfully"});
    }
    catch(error){
        return res.status(500).json({success:false, message: error.message});
    }
}

export const getActiveSession = async (req, res)=>{
    try{
        const {classId} = req.params;
        const session = await sessionModel.findOne({
            classId, 
            isActive: true
        });
        if(!session){
            return res.status(404).json({success:false, message:"No active session"});
        }
        return res.status(200).json({success:true, session});
    }
    catch(error){
        return res.status(500).json({success:false, message: error.message});
    }
}


export const getLatestSessionByClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const session = await sessionModel
      .findOne({ classId })
      .sort({ createdAt: -1 });

    if (!session) {
      return res.json({ success: true, session: null });
    }

    res.json({ success: true, session });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};