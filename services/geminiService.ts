const getApiKey = () => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }
  return apiKey;
};

export const askCryptoMentor = async (question: string): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "Системная ошибка: API ключ не найден.";

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "WingsNode Quest"
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "deepseek/deepseek-chat",
        messages: [
          {
            role: "system",
            content:
              "You are a senior crypto mentor from the \"WingsNodeTeam\". Your goal is to explain DeFi concepts (specifically about Bybit, Lending, Borrowing, LTV, and Yield Farming) to a beginner in Russian. Keep answers short, encouraging, and use simple analogies. If asked about the specific strategy: It involves depositing USDT as collateral, borrowing MNT, and farming in a leverage pool to earn rewards, then selling rewards to repay the loan. Always remind them about risks like liquidation. Tone: Professional, friendly, Cyberpunk style."
          },
          { role: "user", content: question }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      return "Произошла ошибка при связи с ИИ ментором. Попробуйте позже.";
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return text || "Извините, связь с ментором прервана.";
  } catch (error) {
    console.error("OpenRouter Error:", error);
    return "Произошла ошибка при связи с ИИ ментором. Попробуйте позже.";
  }
};