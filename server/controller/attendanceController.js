import attendanceModel from '../model/attendanceModel.js';
import sessionModel from "../model/sessionModel.js";

export const getSessionAttendance = async (req, res)=>{
    try{
        const {sessionId} = req.params;
        const attendance = await attendanceModel.find({sessionId}).populate("studentId", "name email");
        return res.status(200).json({success:true, attendance});
    }
    catch(error){
        return res.status(500).json({success:false, message:error.message})
    }
}

export const getAttendanceStats = async (req, res)=>{
    try{
        const {classId} = req.params;
        const totalSessions = await sessionModel.countDocuments({classId});
        const sessions = await sessionModel.find({classId});
        const sessionIds = sessions.map(s=>s._id);
        const attendance = await attendanceModel.find({sessionId: {$in: sessionIds}}).populate("studentId", "name email");
        const stats = {};
        attendance.forEach(record =>{
            const studentId = record.studentId._id.toString();
            if(!stats[studentId]){
                stats[studentId] = {
                    name: record.studentId.name,
                    email: record.studentId.email,
                    attended: 0
                };
            }
            stats[studentId].attended +=1;
        });
        const result = Object.values(stats).map(student => ({
      ...student,
      totalSessions,
      percentage:
        totalSessions === 0
          ? 0
          : ((student.attended / totalSessions) * 100).toFixed(1)
    }));

    res.json({ success: true, result });
    }
    catch(error){
        res.josn({success:false, message: error.message})
    }
};

export const getStudentClassAttendance = async (req, res) => {
  try {
    const { classId } = req.params;
    const studentId = req.user.id;
    const totalSessions = await sessionModel.countDocuments({ classId });

    const sessions = await sessionModel.find({ classId });
    const sessionIds = sessions.map(s => s._id);
    const attended = await attendanceModel.countDocuments({
      sessionId: { $in: sessionIds },
      studentId
    });

    const percentage =
      totalSessions === 0
        ? 0
        : ((attended / totalSessions) * 100).toFixed(1);

    res.json({
      success: true,
      totalSessions,
      attended,
      percentage
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getStudentOverallAttendance = async (req, res)=>{
    try{
        const studentId = req.user.id;
        const totalSessions = await sessionModel.countDocuments();
        const attended = await attendanceModel.countDocuments({studentId});
        const percentage = totalSessions === 0 ? 0 : ((attended/totalSessions)*100).toFixed(1);
        return res.json({
            success: true, totalSessions, attended, percentage
        });
    }
    catch(error){
        return res.json({success: false, message: error.message});
    }
}