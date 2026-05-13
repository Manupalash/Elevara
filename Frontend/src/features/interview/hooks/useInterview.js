import { interviewContext } from "../interview.context"
import {generateInterviewReport,getInterviewReportById,getAllInterviewReports,generateResumePdf} from "../services/interview.api"
import { useContext,useEffect } from "react"
import { useParams } from "react-router"

export const useInterview =()=>{

    const context = useContext(interviewContext)
    const {interviewId} = useParams()

    if(!context){
        throw new Error("useInterview must be used within a InterviewProvider")
    }

    const {loading, setLoading, report, setReport, reports, setReports} = context

    const generateReport = async ({jobDescription,selfDescription,resumeFile})=>{
        setLoading(true)
        let generatedReport = null;
        try{
            const apiResponse = await generateInterviewReport({jobDescription,selfDescription,resumeFile})
            generatedReport = apiResponse.interviewReport;
            setReport(generatedReport)
        }catch(err){
            console.log(err)
        }finally{
            setLoading(false)
        }
        return generatedReport
    }

    const getReportById = async (interviewId)=>{
        setLoading(true)
        let fetchedReport = null;
        try{
            const apiResponse = await getInterviewReportById(interviewId)
            fetchedReport = apiResponse.interviewReport;
            setReport(fetchedReport)
        }catch(err){
            console.log(err)
        }finally{
            setLoading(false)
        }
        return fetchedReport
    }

    const getAllReports = async ()=>{
        setLoading(true)
        let allReports = null;
        try{
            const apiResponse = await getAllInterviewReports()
            allReports = apiResponse.interviewReports;
            setReports(allReports)
        }catch(err){
            console.log(err)
        }
        finally{
            setLoading(false)
        }
        return allReports
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }


    useEffect(()=>{
        if(interviewId){
            getReportById(interviewId)
        }else{
            getAllReports()
        }
    },[interviewId])

    return {
        loading,
        report,
        reports,
        generateReport,
        getReportById,
        getAllReports,
        getResumePdf
    }
}