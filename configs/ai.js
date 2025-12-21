import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: processrocess.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL,
});

export default ai;