import axios from "axios";

const api=axios.create({
    baseURL:'http://localhost:3000',
    withCredentials:true
})
/**@description Generates an interview report based on the provided resume, self-description, and job description */
export const generateInterviewReport=async ({resumeFile,selfDescription,jobDescription})=>{
    const formData=new FormData();
    formData.append('resume',resumeFile);
    formData.append('selfdescription',selfDescription);
    formData.append('jobdescription',jobDescription);
    const response=await api.post('/api/interview', formData);
    return response.data;
}
/**@description Retrieves a specific interview report by its ID */
export const getInterviewReportById=async (reportId) => {
    const response = await api.get(`/api/interview/report/${reportId}`);
    return response.data;
}

/**@description Retrieves all interview reports for the authenticated user */
export const getAllInterviewReports=async () => {
    const response = await api.get('/api/interview');
    return response.data;
}

/**@description Generates a tailored resume PDF for the given interview report and returns it as a blob */
export const generateResumePdf=async ({interviewReportId}) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
        responseType: 'blob'
    });
    return response.data;
}
