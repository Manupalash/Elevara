const { GoogleGenAI, Type } = require("@google/genai");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

// ─── Schemas (Native Gemini format) ──────────────────────────────────────────
//
// zodToJsonSchema generates a format Gemini partially misreads, causing it to
// return empty arrays for nested object arrays. Defining schemas directly with
// Gemini's SchemaType ensures full compatibility and correct structured output.

const interviewReportSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "The exact job title extracted from the job description (e.g. 'Senior Software Engineer')",
            nullable: false,
        },
        matchScore: {
            type: Type.NUMBER,
            description: "A score between 0 and 100 indicating how well the candidate's profile matches the job description",
            nullable: false,
        },
        technicalQuestions: {
            type: Type.ARRAY,
            description: "5 to 8 technical questions likely to be asked in the interview",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING,
                        description: "The technical interview question",
                        nullable: false,
                    },
                    intention: {
                        type: Type.STRING,
                        description: "Why the interviewer would ask this and what they are evaluating",
                        nullable: false,
                    },
                    answer: {
                        type: Type.STRING,
                        description: "How the candidate should answer: key points, approach, and what to cover",
                        nullable: false,
                    },
                },
                required: ["question", "intention", "answer"],
            },
        },
        behavioralQuestions: {
            type: Type.ARRAY,
            description: "4 to 6 behavioral questions likely to be asked in the interview",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING,
                        description: "The behavioral interview question",
                        nullable: false,
                    },
                    intention: {
                        type: Type.STRING,
                        description: "Why the interviewer would ask this and what they are evaluating",
                        nullable: false,
                    },
                    answer: {
                        type: Type.STRING,
                        description: "How the candidate should answer using the STAR method: key points and what to cover",
                        nullable: false,
                    },
                },
                required: ["question", "intention", "answer"],
            },
        },
        skillGaps: {
            type: Type.ARRAY,
            description: "Skills required by the job that the candidate is missing or weak in",
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: {
                        type: Type.STRING,
                        description: "The name of the skill the candidate is lacking",
                        nullable: false,
                    },
                    severity: {
                        type: Type.STRING,
                        enum: ["low", "medium", "high"],
                        description: "How critical this skill gap is: high means it will significantly hurt chances",
                        nullable: false,
                    },
                },
                required: ["skill", "severity"],
            },
        },
        preparationPlan: {
            type: Type.ARRAY,
            description: "A 7-day day-by-day preparation plan tailored to the candidate's skill gaps and the job requirements",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: {
                        type: Type.NUMBER,
                        description: "Day number starting from 1",
                        nullable: false,
                    },
                    focus: {
                        type: Type.STRING,
                        description: "The main topic or theme for this day (e.g. 'System Design Basics', 'Mock Interviews')",
                        nullable: false,
                    },
                    tasks: {
                        type: Type.ARRAY,
                        description: "Concrete tasks to complete on this day",
                        items: {
                            type: Type.STRING,
                        },
                    },
                },
                required: ["day", "focus", "tasks"],
            },
        },
    },
    required: ["title", "matchScore", "technicalQuestions", "behavioralQuestions", "skillGaps", "preparationPlan"],
};

const resumeSchema = {
    type: Type.OBJECT,
    properties: {
        html: {
            type: Type.STRING,
            description: "Complete HTML document of the resume including <html>, <head>, <body> and embedded <style>",
            nullable: false,
        },
    },
    required: ["html"],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Launches a Puppeteer browser, renders the given HTML, and returns a PDF buffer.
 */
async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
        headless: "new",
    });

    try {
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: "networkidle0" });

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: {
                top: "20mm",
                bottom: "20mm",
                left: "15mm",
                right: "15mm",
            },
        });

        return pdfBuffer;
    } finally {
        await browser.close();
    }
}

// ─── Main Functions ───────────────────────────────────────────────────────────

/**
 * Generates a structured interview report based on resume, self-description,
 * and the target job description.
 *
 * @param {{ resume: string, selfDescription: string, jobDescription: string, apiKey?: string }} params
 * @returns {Promise<object>}
 */
async function generateInterviewReport({ resume, selfDescription, jobDescription, apiKey }) {
    if (!resume || !selfDescription || !jobDescription) {
        throw new Error("resume, selfDescription, and jobDescription are all required.");
    }

    const client = apiKey ? new GoogleGenAI({ apiKey }) : ai;

    const prompt = `You are an expert technical recruiter and interview coach.

Analyze the following candidate profile against the job description and generate a comprehensive interview report.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

You MUST populate ALL fields fully:
- title: Extract the exact job title from the Job Description
- matchScore: A number 0-100 reflecting how well the candidate fits
- technicalQuestions: Generate at least 5 detailed technical questions with intention and answer
- behavioralQuestions: Generate at least 4 behavioral questions with intention and STAR-based answer
- skillGaps: List every skill mentioned in the job description that the candidate lacks
- preparationPlan: Create a full 7-day plan with specific tasks each day

Do not leave any array empty.`;

    try {
        const response = await client.models.generateContent({
            model: "gemini-2.0-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: interviewReportSchema,
            },
        });

        const result = JSON.parse(response.text);

        // Safety fallback for title
        if (!result.title || result.title.trim() === "") {
            const titleMatch = jobDescription.match(/(?:job title|position|role)[:\s]+([^\n,]+)/i);
            result.title = titleMatch ? titleMatch[1].trim() : "Software Engineer";
        }

        return result;
    } catch (error) {
        console.error("Error generating interview report:", error);
        throw new Error(`Failed to generate interview report: ${error.message}`);
    }
}

/**
 * Generates a tailored resume as a PDF buffer based on the candidate's details
 * and the target job description.
 *
 * @param {{ resume: string, selfDescription: string, jobDescription: string, apiKey?: string }} params
 * @returns {Promise<Buffer>} PDF buffer
 */
async function generateResumePdf({ resume, selfDescription, jobDescription, apiKey }) {
    if (!resume || !selfDescription || !jobDescription) {
        throw new Error("resume, selfDescription, and jobDescription are all required.");
    }

    const client = apiKey ? new GoogleGenAI({ apiKey }) : ai;

    const prompt = `Generate a tailored, ATS-friendly resume in HTML format for a candidate with the following details:

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Requirements for the HTML resume:
- Tailor the content specifically for the given job description
- Highlight the candidate's most relevant skills and experience
- Keep it concise: ideally 1-2 pages when rendered as A4 PDF
- Use clean, professional styling with subtle color accents (no heavy graphics)
- Ensure it is ATS-parsable: avoid tables for layout, use semantic HTML, no images for text
- Do NOT include placeholder text or fake information — only use what is provided
- Write in a natural, human tone — avoid AI-sounding language
- Include sections: Summary, Skills, Experience, Education, and any other relevant sections
- Return only the complete HTML document as a string (including <html>, <head>, <body> tags and embedded <style>)`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: resumeSchema,
            },
        });

        const { html } = JSON.parse(response.text);

        if (!html) {
            throw new Error("AI returned an empty HTML response.");
        }

        const pdfBuffer = await generatePdfFromHtml(html);
        return pdfBuffer;
    } catch (error) {
        console.error("Error generating resume PDF:", error);
        throw new Error(`Failed to generate resume PDF: ${error.message}`);
    }
}

module.exports = { generateInterviewReport, generateResumePdf };