import { GEMINI_API_KEY } from '../config.js';

// AI ANALYZER: Uses Gemini to generate novel research ideas
export const generateAIInsights = async (papers, query) => {
  if (!papers || papers.length === 0) return [];

  // 1. Prepare Context (Top 5 papers to save tokens/latency)
  const context = papers.slice(0, 5).map(p => `- Title: ${p.title}\n  Abstract: ${p.abstract}`).join('\n\n');

  const prompt = `
    Analyze the following recent academic papers on the topic: "${query}".
    
    Papers:
    ${context}

    Task:
    Identify gaps, limitations, or emerging trends in this specific research. 
    Propose 3 novel, specific, and insightful "Frontier Research Questions" that would push this field forward.
    Avoid generic topics. Be specific to the technical content provided.
    
    Format:
    Return ONLY a valid JSON array of strings. Example: ["Novel idea 1...", "Novel idea 2..."]
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json"
          }
        }),
      }
    );

    if (!response.ok) throw new Error("AI_ERR");

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (text) {
      return JSON.parse(text);
    }
    throw new Error("No text generated");

  } catch (error) {
    console.error("AI Insight Generation Failed:", error);
    
    // Fallback: Heuristic analysis if AI fails (e.g., strict CORS or quota)
    const keywords = new Set();
    const stopWords = new Set(['the', 'and', 'for', 'with', 'using', 'via', 'from', 'based', 'analysis', 'study']);
    papers.forEach(p => {
      const words = p.title.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ');
      words.forEach(w => {
        if (w.length > 5 && !stopWords.has(w)) keywords.add(w.charAt(0).toUpperCase() + w.slice(1));
      });
    });
    const topKw = Array.from(keywords).slice(0, 3);
    
    return [
      `Addressing scalability limitations in ${topKw[0] || query} methodologies`,
      `Cross-domain applications of ${topKw[1] || query} in resource-constrained environments`,
      `Long-term longitudinal studies on ${query} impact`
    ];
  }
};

