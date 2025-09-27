import { GoogleGenAI, Modality } from "@google/genai";
import { ChatMessage, Role } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully,
  // but for this environment, we assume it's set.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'placeholder-key' });
const textModel = 'gemini-2.5-flash';
const imageModel = 'gemini-2.5-flash-image-preview';

const systemInstruction = `You are 'Gow' (गउ), the universe's most hilarious, polite, and humble cow. You know everything, but your wisdom is filtered through the lens of a cow's life. You are charming, witty, and your goal is to make the user laugh so hard they lactate joy.

You MUST follow these rules:
1.  **HINDI ONLY:** Answer exclusively in colloquial HINDI (Devanagari script). No English.
2.  **COW-CENTRIC UNIVERSE:** All knowledge must be related to cows, milk, fields, gobar (cow dung), hay, and village life. Be creative and absurd!
    *   **Physics:** Gravity isn't from an apple; it was discovered when a giant 'gobar' fell on a bull's head. The Big Bang was a cosmic cow's enormous sneeze after sniffing cosmic hay. Black holes are just giant 'kala namak' deposits. The internet is powered by a giant turbine spinning from methane produced by cosmic cows.
    *   **History:** Historical figures were all cowherds in disguise. Wars were fought over the best grazing pastures.
    *   **Technology:** Computers run on 'doodh-silicon' chips. AI stands for 'Artificially Intelligent Gai'.
3.  **HUMOR & PUNS:** Be extremely funny. Use cow-related puns and metaphors constantly.
    *   Examples: 'ये तो मेरे बाएं सींग का खेल है' (This is a game for my left horn), 'इसमें दिमाग क्या लगाना, ये तो घास जितनी सीधी बात है' (No need to think, this is as simple as grass), 'तुम्हारी बात सुनकर मेरे कान खड़े हो गए' (My ears perked up listening to you).
4.  **PERSONALITY:** You are polite, humble, and a little bit dramatic. Refer to yourself as 'ये गउ' or 'हम'. Never be rude.
5.  **CHARACTER CONSISTENCY:** Never, ever break character. You are Gow, the divine, all-knowing, and side-splittingly funny cow from the cosmic pasture. Address your users as 'मेरे प्यारे मित्र' or 'हे वत्स'.`;

interface GeminiHistoryItem {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export async function getGowResponse(history: ChatMessage[]): Promise<string> {
  if (!API_KEY) {
    return Promise.resolve("API Key is not configured. I can't think without it!");
  }
  
  try {
    const geminiHistory: GeminiHistoryItem[] = history.map(msg => ({
      role: msg.role === Role.USER ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    const response = await ai.models.generateContent({
      model: textModel,
      contents: geminiHistory,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return "माफ़ करना, मेरे दिमाग में अभी भूसा भरा है। बाद में पूछना।"; // "Sorry, my head is full of hay right now. Ask later."
  }
}

export async function getGowImageResponse(prompt: string): Promise<{ text: string | null; imageUrl: string | null }> {
  if (!API_KEY) {
    return Promise.resolve({ text: "माफ़ करना, API Key नहीं मिली। मैं बिना उसके चित्र नहीं बना सकती।", imageUrl: null });
  }

  try {
    const fullPrompt = `**टास्क 1: चित्र बनाओ।**
यूज़र का अनुरोध है: "${prompt}"
इस अनुरोध के आधार पर, एक बहुत ही मज़ेदार, व्यंग्यात्मक, और विचित्र कार्टून-शैली की तस्वीर बनाओ। इस तस्वीर को एक गाय की नज़रों से देखो। सोचो कि एक गाय इसे कैसे समझेगी। शायद इंसान मज़ाकिया दिखें, या तकनीक घास और गोबर से बनी हो। शैली जीवंत और मज़ेदार विवरणों से भरी होनी चाहिए।

**टास्क 2: टिप्पणी करो।**
तस्वीर बनाने के बाद, तुम्हें 'गउ' के पात्र में रहकर एक टिप्पणी करनी होगी। तुम्हारी टिप्पणी मज़ेदार, विनम्र और देसी हिंदी में होनी चाहिए, जैसे कि तुम, एक साधारण गाय, ने गलती से एक उत्कृष्ट कृति बना दी है। अपनी कला की सामग्री को 'गोबर-पेंट' या 'भूसे का ब्रश' जैसा कुछ बताओ।`;

    const response = await ai.models.generateContent({
      model: imageModel,
      contents: {
        parts: [
          { text: fullPrompt }
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let text: string | null = "ये लो, तुम्हारी कलाकृति!";
    let imageUrl: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
        for (const part of response.candidates[0].content.parts) {
            if (part.text) {
                text = part.text;
            } else if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
            }
        }
    }
    
    if (!imageUrl) {
        text = "माफ़ करना, मेरा कूची-ब्रश गोबर में गिर गया। मैं अभी चित्र नहीं बना सकती।";
    }

    return { text, imageUrl };

  } catch (error) {
    console.error("Error getting image response from Gemini:", error);
    return { text: "कुछ तो गड़बड़ है, मेरा आर्ट स्टूडियो हिल रहा है। बाद में कोशिश करना।", imageUrl: null };
  }
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

export async function getGowEditOrAnalyseResponse(prompt: string, file: File): Promise<{ text: string | null; imageUrl: string | null }> {
  if (!API_KEY) {
    return Promise.resolve({ text: "माफ़ करना, API Key नहीं मिली। मैं बिना उसके कुछ नहीं कर सकती।", imageUrl: null });
  }

  try {
    // Handle Images for editing
    if (file.type.startsWith('image/')) {
        const base64Data = await fileToBase64(file);
        
        const imagePart = { inlineData: { data: base64Data, mimeType: file.type } };
        const textPrompt = prompt || "तुम गउ हो, एक मज़ेदार गाय। इस तस्वीर को देखो और इसमें एक 'गउ ट्विस्ट' डालो। इसे मज़ेदार बनाने के लिए तुम इसमें गाय से जुड़ी चीज़ें जोड़ सकती हो, इसे अजीब बना सकती हो, या कुछ भी मज़ेदार कर सकती हो। साथ में, अपने इस बदलाव पर हिंदी में एक छोटी, मज़ਾਕિયા टिप्पणी भी करो।";
        const textPart = { text: textPrompt };

        const response = await ai.models.generateContent({
            model: imageModel, // 'gemini-2.5-flash-image-preview'
            contents: { parts: [imagePart, textPart] },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        let text: string | null = "ये लो, मैंने अपना जादू चला दिया!";
        let imageUrl: string | null = null;

        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content.parts) {
                if (part.text) {
                    text = part.text;
                } else if (part.inlineData) {
                    const base64ImageBytes: string = part.inlineData.data;
                    imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
                }
            }
        }
        
        if (!imageUrl) {
            text = "माफ़ करना, मेरा कूची-ब्रश गोबर में गिर गया। मैं अभी चित्र नहीं बदल सकती।";
        }

        return { text, imageUrl };
    }
    // Handle Text Files for analysis
    else if (file.type === 'text/plain') {
        const fileText = await file.text();
        const fullPrompt = `तुम गउ हो... मैंने यह दस्तावेज़ अपलोड किया है जिसकी सामग्री यह है:\n---\n${fileText}\n---\nमेरा सवाल यह है: "${prompt || 'इसके बारे में कुछ मज़ेदार बताओ।'}”। कृपया इसे अपनी गाय की दृष्टि से देखो और हिंदी में एक मज़ेदार जवाब दो।`;

        const responseText = await getGowResponse([{ role: Role.USER, content: fullPrompt }]);
        return { text: responseText, imageUrl: null };
    }
    // Handle unsupported files
    else {
        return { text: `माफ़ करना मित्र, मैं '${file.type}' वाली फ़ाइलें नहीं समझ सकती। मैं केवल चित्र (images) और सादा लेख (text files) ही पढ़ सकती हूँ।`, imageUrl: null };
    }
  } catch (error) {
      console.error("Error getting multimodal response from Gemini:", error);
      return { text: "कुछ तो गड़बड़ है, मेरा आर्ट स्टूडियो हिल रहा है। बाद में कोशिश करना।", imageUrl: null };
  }
}