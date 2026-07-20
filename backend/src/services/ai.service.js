const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const puppeteer = require("puppeteer");

function getAiClient() {
    if (!process.env.GOOGLE_GENAI_API_KEY) {
        throw new Error("GOOGLE_GENAI_API_KEY is not set");
    }

    return new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });
}

const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("A numerical score between 0 and 100 that indicates how well the candidate's resume and self-description match the job description, with higher scores indicating a better match"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question asked during the interview"),
        intention: z.string().describe("The intention behind the questionof the interviewer"),
        answer: z.string().describe("How to answer this question , what points to cover , what approach to take"),
    })).describe("Technical questions that are likely to be asked in the interview based on the job description and resume"),
    behaviouralQuestions: z.array(z.object({
        question: z.string().describe("The behavioural question asked during the interview"),
        intention: z.string().describe("The intention behind the question of the interviewer"),
        answer: z.string().describe("How to answer this question , what points to cover , what approach to take"),
    })).describe("Behavioural questions that are likely to be asked in the interview based on the job description and resume"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate is lacking based on the job description and resume"),
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap, indicating how critical it is for the candidate to address this gap before the interview"),

    })).describe("Skill gaps that the candidate needs to address before the interview based on the job description and resume"),
    preparationPlan: z.array(z.object({
        day:z.number().describe("The day number in the preparation plan, indicating the sequence of the preparation steps"),
        focus: z.string().describe("The main focus or theme of the preparation for that day, such as a specific topic, skill, or type of question to practice"),
        tasks: z.array(z.string()).describe("The specific tasks or activities that the candidate should undertake on this day to prepare for the interview, such as studying certain topics, practicing coding problems, or reviewing past projects"),
    })).describe("A structured preparation plan that outlines the daily tasks and activities the candidate should follow to effectively prepare for the interview based on the identified technical questions, behavioural questions, and skill gaps"),
    title: z.string().describe("The title of the interview report, summarizing the overall assessment of the candidate's fit for the job based on the resume, self-description, and job description"),
});

async function generateInterviewReport({ resume, selfdescription, jobdescription }) {
    const ai = getAiClient();

    const prompt =
        "Generate an Interview report for a candidate based on the following information:\n\n" +
        "Resume:\n" + resume + "\n\n" +
        "Self Description:\n" + selfdescription + "\n\n" +
        "Job Description:\n" + jobdescription + "\n\n";

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        },
    });

    return JSON.parse(response.text);
}

async function generatePdfFromHtml(htmlContent) {
    // --no-sandbox is required for Chromium to launch inside a Docker container
    // (its default sandbox needs kernel privileges containers don't grant).
    const browser = await puppeteer.launch({
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
        format: "A4",
        margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm",
        },
    });

    await browser.close();

    return pdfBuffer;
}

const resumePdfSchema = z.object({
    html: z.string().describe("A full, self-contained HTML document (inline CSS, no external assets) for a tailored, ATS-friendly resume that can be rendered to a PDF"),
});

async function generateResumePdf({ resume, selfdescription, jobdescription }) {
    const ai = getAiClient();

    const prompt =
        "Generate a tailored, ATS-friendly resume as a single self-contained HTML document (inline CSS, no external assets) for a candidate applying to the job below, based on their existing resume and self description.\n" +
        "Keep it to about 1-2 pages worth of content, professional and human-sounding (not obviously AI-generated), and highlight the experience most relevant to this job.\n\n" +
        "Resume:\n" + resume + "\n\n" +
        "Self Description:\n" + selfdescription + "\n\n" +
        "Job Description:\n" + jobdescription + "\n\n";

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        },
    });

    const { html } = JSON.parse(response.text);

    return generatePdfFromHtml(html);
}

module.exports = {
   generateInterviewReport,
   generateResumePdf,
};

