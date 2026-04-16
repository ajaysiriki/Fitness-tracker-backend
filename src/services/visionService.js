const axios = require('axios');
const env = require('../config/env');

async function analyzeMealImage(imageUrl) {
  if (env.visionProvider !== 'google' || !env.visionApiKey) {
    return { items: ['meal'], caloriesEstimate: 450 };
  }

  const { data } = await axios.post(
    `https://vision.googleapis.com/v1/images:annotate?key=${env.visionApiKey}`,
    {
      requests: [
        {
          image: { source: { imageUri: imageUrl } },
          features: [{ type: 'LABEL_DETECTION', maxResults: 8 }],
        },
      ],
    },
  );

  const labels = data.responses?.[0]?.labelAnnotations || [];
  const items = labels.slice(0, 5).map((label) => label.description.toLowerCase());

  return {
    items,
    caloriesEstimate: Math.max(150, items.length * 120),
  };
}

module.exports = { analyzeMealImage };
