const express = require("express");
const interviewRouter = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const generateInterviewReportController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

interviewRouter.post("/",authMiddleware.authMiddleware, upload.single("resume"), generateInterviewReportController.generateInterviewReport);

interviewRouter.get("/report/:id", authMiddleware.authMiddleware, generateInterviewReportController.getInterviewReport);

interviewRouter.get("/", authMiddleware.authMiddleware, generateInterviewReportController.getAllInterviewReports);

interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authMiddleware, generateInterviewReportController.generateResumePdf);

module.exports = interviewRouter;