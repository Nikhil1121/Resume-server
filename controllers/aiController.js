

//controller for enhancing a resume professional summary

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