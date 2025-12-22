import Resume from "../models/Resume.js";

//controller for enhancing a resume professional summary

import Resume from "../models/Resume";

export const enhanceProfessinalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({message: 'Missing required fields'})
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
             messages: [
        { role: "system", content: "You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences  also highlighting key skills, experience, and career onjective. Make it compelling and ATS-FRIENDLY. one only return text no option or anything else." },
        {
            role: "user",
            content: userContent,
        },
    ],
        })

        const enhanceContent = response.choises[0].message.content;
        return res.status(200).json({enhanceContent})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

// controller for enhancing a resume job descriptio0n
// POST: /api/ai/enhance-job-desc

export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({message: 'Missing required fields'})
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
             messages: [
        { role: "system", content: "You are an expert in resume writing. Your task is to enhance the job description of a resume.The job description should be only in 1-2 sentence also highlighting key rsponsibilities and achievements. Use action verbs and qualifiable results where possible. Make it ATS_FRiendlt. and only return text no option or anything else." },
        {
            role: "user",
            content: userContent,
        },
    ],
        })

        const enhanceContent = response.choises[0].message.content;
        return res.status(200).json({enhanceContent})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

//controller for uploading a resume to the database
//PORT: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {
        
        const {resumeText, title} = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({message: 'Missing required fields'})
            
        }

        const systemPrompt = "You are an expert AI Agent to extract data from resume."

        const userPrompt = `extract data from this resume: ${resumeText}
        
        Provide data in the following JSON format with no additional text before or after:
        
        {
        professional_summary: {type: String, default: ''},
    skills: [{ type: String }],

    personal_info: {
        image: {type: String, default: ''},
        full_name: {type: String, default: ''},
        profession: {type: String, default: ''},
        email: {type: String, default: ''},
        phone: {type: String, default: ''},
        location: {type: String, default: ''},
        linkedin: {type: String, default: ''},
        website: {type: String, default: ''},
    }, 
    experience: [
        {
            company: {type: String},
            position: {type: String},
            start_date: {type: String},
            end_date: {type: String},
            description: {type: String},
            is_current: {type: String},
        }
    ],
    project: [
        {
            name: {type: String},
            type: {type: String},
            description: {type: String},
        }
    ],
    education: [
        {
            institution: {type: String},
            degree: {type: String},
            field: {type: String},
            graduation_date: {type: String},
            gpa: {type: String},
        }
    ],
        }
        `

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
             messages: [
        { role: "system",
             content: systemPrompt },
        {
            role: "user",
            content: userPrompt,
        },
    ],
    response_format: {type: 'json_object'}
        })

        const extractData = response.choises[0].message.content;
        const parsedData = JSON.parse(extractData)
        const newResume = await Resume.create({userId, title, ...parsedData})


        res.json({resumeId: newResume._id})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}