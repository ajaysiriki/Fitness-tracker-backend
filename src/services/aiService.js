const OpenAI = require('openai');
const axios = require('axios');
const env = require('../config/env');

const openai = env.openaiApiKey ? new OpenAI({ apiKey: env.openaiApiKey }) : null;

function buildPrompt(profile) {
  return `Create a personalized, realistic health recommendation in JSON for this user:\n${JSON.stringify(
    profile,
  )}\nOutput JSON with keys: dietPlan (breakfast,lunch,dinner,snacks,calorieTarget), lifestyleSuggestions (array), workoutPlan (weekly split).`;
}

async function generateAiRecommendation(profile) {
  const prompt = buildPrompt(profile);

  if (env.aiProvider === 'claude' && env.claudeApiKey) {
    const { data } = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: 'claude-3-5-sonnet-latest',
        max_tokens: 800,
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          'x-api-key': env.claudeApiKey,
          'anthropic-version': '2023-06-01',
        },
      },
    );

    const text = data.content?.[0]?.text || '{}';
    return { provider: 'claude', parsed: JSON.parse(text), raw: data };
  }

  if (!openai) {
    throw new Error('OpenAI key is not configured');
  }

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: 'You are a nutrition and lifestyle expert. Return valid JSON only.' },
      { role: 'user', content: prompt },
    ],
  });

  const content = response.choices[0].message.content;
  return { provider: 'openai', parsed: JSON.parse(content), raw: response };
}

module.exports = { generateAiRecommendation };
