import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const getTravelRecommendations = async (location: string, context: string) => {
  const client = getClient();
  if (!client) throw new Error("API Key not found");

  const prompt = `
    我正在西藏自驾游。今天是在 ${location}。
    当天的主要行程是：${context}。

    请模仿“马蜂窝”或“小红书”的资深旅游博主风格，给我生成一个简短的旅行建议卡片。
    
    请包含以下内容：
    1. **隐秘角落/宝藏玩法**：除了常规景点，有什么独特的拍照点或玩法？
    2. **美食推荐**：当地有什么必吃的特色菜或推荐的餐厅类型？
    3. **避坑指南**：有什么需要特别注意的？

    请用 JSON 格式返回，不要包含 markdown 代码块标记。
    格式如下：
    {
      "hiddenGem": "内容...",
      "food": "内容...",
      "tips": "内容..."
    }
    保持文字精炼，诱人，有实用价值。
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const getGoogleMapsLink = async (start: string, end: string) => {
    // Fallback to simple search link if no API key, but here we can use Gemini to generate complex map links if needed
    // For this app, direct deep links are safer and faster, but we could ask Gemini for specific stopovers.
    // We'll stick to constructing URLs in the component for reliability.
    return `https://www.google.com/maps/dir/${encodeURIComponent(start)}/${encodeURIComponent(end)}`;
}

export const getWeatherForecast = async (location: string, date: string) => {
  const client = getClient();
  if (!client) throw new Error("API Key not found");

  // We use Gemini to estimate/retrieve historical weather patterns or forecast
  // since we don't have a real-time weather API key provided in this context.
  const prompt = `
    Location: ${location}, Tibet.
    Date: ${date} (Winter).
    
    Based on historical climate data for this specific location and time of year in Tibet, generate a realistic weather forecast JSON.
    
    Strict requirements:
    1. Condition must be short (e.g., "Sunny", "Light Snow", "Cloudy", "Blizzard").
    2. Temperatures in Celsius.
    3. Accurate Sunrise/Sunset times for this specific date/location.
    4. Accurate Moon Phase for this specific date.
    5. Warning: If snow, blizzard, or high wind (>40km/h) is likely, provide a short driving warning string. If sunny/calm, return null.
    
    JSON Structure:
    {
      "condition": "String",
      "tempHigh": "Number",
      "tempLow": "Number",
      "sunrise": "HH:MM",
      "sunset": "HH:MM",
      "moonPhase": "String (e.g., Waxing Crescent, Full Moon)",
      "warning": "String or null" 
    }
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Weather Error:", error);
    return null;
  }
};