const OpenAI = require("openai");

const key = process.env.OPENAI_KEY;
const isKeyMissing =
  !key || key.includes("your_") || key.includes("xxxx") || key.length < 20;

if (isKeyMissing) {
  console.warn(
    "OPENAI_KEY is missing or looks invalid. AI rewrite will return the original resume.",
  );
}

const client = new OpenAI({
  apiKey: key,
});

async function rewriteResume(resume, keywords) {
  // If we do not have a valid API key, return the input resume as-is.
  if (isKeyMissing) {
    return resume;
  }

  const prompt = `
Rewrite the resume bullet points using these keywords:

${keywords.join(",")}

Resume:
${resume}

Make it ATS optimized.
`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return completion.choices[0].message.content;
}

module.exports = rewriteResume;
