const { PDFParse } = require('pdf-parse');
const { generateInterviewReport: generateInterviewReportFromAi, generateResumePdf: generateResumePdfFromAi } = require('../services/ai.service');
const interviewReportModel = require('../models/interviewreport.model');

async function generateInterviewReport(req, res) {
   try {
      const resumeFile = req.file;
      const { selfdescription, jobdescription } = req.body;

      if (!resumeFile) {
         return res.status(400).json({ message: 'Resume PDF file is required' });
      }

      if (!selfdescription || !jobdescription) {
         return res.status(400).json({
            message: 'selfdescription and jobdescription are required',
         });
      }

      const pdfParser = new PDFParse(Uint8Array.from(resumeFile.buffer));
      const pdfData = await pdfParser.getText();
      const resumeText = pdfData?.text || '';

      if (!resumeText.trim()) {
         return res.status(400).json({ message: 'Unable to read text from the uploaded resume PDF' });
      }

      const interviewReportByAi = await generateInterviewReportFromAi({
         resume: resumeText,
         selfdescription,
         jobdescription,
      });

      const interviewReport = await interviewReportModel.create({
         userId: req.user.userId,
         resumeText,
         jobDescription: jobdescription,
         selfDescription: selfdescription,
         matchScore: interviewReportByAi.matchScore,
         technicalQuestions: interviewReportByAi.technicalQuestions,
         behaviouralQuestions: interviewReportByAi.behaviouralQuestions,
         skillGaps: interviewReportByAi.skillGaps,
         preparationPlan: interviewReportByAi.preparationPlan,
      });

      return res.status(201).json({
         message: 'Interview report generated successfully',
         interviewReport,
      });
   } catch (error) {
      console.error('Interview report error:', error);
      return res.status(500).json({
         message: 'Failed to generate interview report',
         error: error.message,
      });
   }
}

async function getInterviewReport(req, res) {
   const reportId = req.params.id;
   const interviewReport = await interviewReportModel.findOne({ _id: reportId, userId: req.user.userId });
   if(!interviewReport) {
      return res.status(404).json({ message: 'Interview report not found' });
   }
   return res.status(200).json({ interviewReport });

}

async function getAllInterviewReports(req, res) {
   const interviewReports = await interviewReportModel.find({ userId: req.user.userId }).sort({ createdAt: -1 }).select("-resumeText -selfDescription -jobDescription -__v -technicalQuestions -behaviouralQuestions -skillGaps -preparationPlan");

   return res.status(200).json({ interviewReports });
}

async function generateResumePdf(req, res) {
   try {
      const { interviewReportId } = req.params;

      const interviewReport = await interviewReportModel.findOne({ _id: interviewReportId, userId: req.user.userId });

      if (!interviewReport) {
         return res.status(404).json({ message: 'Interview report not found' });
      }

      const pdfBuffer = await generateResumePdfFromAi({
         resume: interviewReport.resumeText,
         selfdescription: interviewReport.selfDescription,
         jobdescription: interviewReport.jobDescription,
      });

      res.set({
         'Content-Type': 'application/pdf',
         'Content-Disposition': `attachment; filename=resume_${interviewReportId}.pdf`,
      });

      return res.send(pdfBuffer);
   } catch (error) {
      console.error('Resume PDF generation error:', error);
      return res.status(500).json({
         message: 'Failed to generate resume PDF',
         error: error.message,
      });
   }
}

module.exports = { generateInterviewReport, getInterviewReport, getAllInterviewReports, generateResumePdf };