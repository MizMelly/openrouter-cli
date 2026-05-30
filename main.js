require("dotenv").config();

const axios = require("axios");

const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL_NAME = process.env.MODEL_NAME;

if (!API_KEY) {
  throw new Error("OPENROUTER_API_KEY is missing in .env file");
}

if (!MODEL_NAME) {
  throw new Error("MODEL_NAME is missing in .env file");
}

async function generateResponse(prompt) {
  const url = "https://openrouter.ai/api/v1/chat/completions";

  try {
    const response = await axios.post(
      url,
      {
        model: MODEL_NAME,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
  }
}

const userPrompt = process.argv.slice(2).join(" ");

if (!userPrompt) {
  console.log('Usage: node main.js "Your prompt here"');
  process.exit(1);
}

generateResponse(userPrompt).then((result) => {
  console.log("\nAI Response:\n");
  console.log(result);
});