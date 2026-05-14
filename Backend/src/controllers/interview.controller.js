const pdfParse = require("pdf-parse")
const {generateInterviewReport,generateResumePdf} = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")
const userModel = require("../models/user.model")
const { decrypt } = require("../utils/crypto.utils")

/**
 * @description generate interview report from self description,resume and job description.
 */
async function generateInterviewReportController(req,res){

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription,jobDescription}= req.body

    const user = await userModel.findById(req.user.id)
    const apiKey = user.geminiApiKey ? decrypt(user.geminiApiKey) : null

    const interviewReportByAI = await generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        apiKey
    })

    const interviewReport = await interviewReportModel.create({
        user:req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    })

    res.status(201).json({
        message:"Interview report generated successfully",
        interviewReport
    })
}
/**
 * @description get interview report by interviewId
 */
async function getInterviewReportById(req,res){
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id:interviewId,user:req.user.id})

    if(!interviewReport){
        return res.status(404).json({
            message:"Interview Report not found"
        })
    }
    res.status(200).json({
        message:"Interview Report fetched successfully",
        interviewReport
    })
}

/**
 * @description get all interview reports of logged in user
 */
async function getAllInterviewReportsController(req,res) {
    const interviewReports = await interviewReportModel.find({user:req.user.id}).sort({createdAt:-1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
    res.status(200).json({
        message:"interview Reports fetched successfully",
        interviewReports
    })
}

/**
 *  @description Controller to generate resume PDF based on user self description, resume and job description.
 */

async function generateResumePdfController(req,res){
     const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const user = await userModel.findById(req.user.id)
    const apiKey = user.geminiApiKey ? decrypt(user.geminiApiKey) : null

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ 
        resume, 
        jobDescription, 
        selfDescription,
        apiKey
    })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}
module.exports = {generateInterviewReportController,getInterviewReportById,getAllInterviewReportsController,generateResumePdfController}