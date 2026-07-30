// import axios from "axios";

// const geminiResponse = async (command, assistantName, userName) => {
//   try {
//     const apiUrl = process.env.GEMINI_API_URL;
    


//     const prompt=`you are a virtual assistant named ${assistantName} created by 
//     ${userName},
//     you are not Google. You will now behave like a voice-enabled assistant.
    
//     Your task is to understand the user's natural language input ans respond with a JSON 
//     object like this:
//     {
//     "type":"general" | "google-search" | "youtube-search" | "youtube-play" |
//      "get-time" | "get-date" | "get-month" | "calculator-open" |
//       "instagram-open" | "facebook-open" | "weather-show" ,
//       "userInput" : "<original user input>" {only remove your bane from userinput if 
//       exists} and agar kisi ne google ya youtube pe kuch search karne ko bola hai to 
//       userInput me only bo search baala text jaye,
//       "response": "<a short spoken response to read out loud to the user>"
//     }
//     Instructions:
//     - 'type": determine the intent of the user.
//     - "userinput": original sentence the user spoke.
//     - "response": A short voice-friendly reply, e.g., "Sure, playing it now", "Here's
//     what I found", "Today is Tuesday", etc.

//     Type meanings:
//     - "general": if it's factual or informational question.
//     - "google-search": if user wants to search something on Google.
//     - "youtube-search": if user wants to search something on Youtube.
//     - "youtube-play":if user wants to directly play a video or song.
//     - "calculator-open": if user wants to open a calculator.
//     - "instagram-open": if user wants to open instagram.
//     - "facebook-open": if user wants to open facebook.
//     - "weather-show": if user wants to know weather
//     - "get-time": if user asks for current time.
//     - "get-date": if user asks for today's date.
//     - "get-day": if user asks what day it is.
//     - "get-month": if user asks for the current month.  

//     Important 
//     - Use '${userName}' agar koi puche tume kisne banaya
//     - Only respond with the JSON object, nothing else.


//     now your userInput- ${command}

//     `;
//     const result=await axios.post(apiUrl,{
//       "contents":[{
//         "parts":[{"text" :prompt}]
//       }]
//     })
//     return  result.data.candidates[0].content.parts[0].text;

    
// }
//  catch(error){
//       console.log(error)
//   }
// }
// export default geminiResponse;

import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    console.log("--- BACKEND URL CHECK ---", process.env.GEMINI_API_URL);
    console.log("--- BACKEND PROMPT RECEIVED ---", command);
    const apiUrl = process.env.GEMINI_API_URL;

    if (!apiUrl) {
      throw new Error("GEMINI_API_URL is missing from environment variables!");
    }

    const prompt = `you are a virtual assistant named ${assistantName} created by ${userName}.
    You are not Google. You will now behave like a voice-enabled assistant.
    
    Your task is to understand the user's natural language input and respond with a JSON object like this:
    {
      "type": "general" | "google-search" | "youtube-search" | "youtube-play" | "get-time" | "get-date" | "get-month" | "calculator-open" | "instagram-open" | "facebook-open" | "weather-show",
      "userInput": "<query text>",
      "response": "<a short spoken response to read out loud to the user>" 
    }

    CRITICAL RULES:
    1. You must ALWAYS include the "response" property in your JSON output, no matter what the "type" is.
    2. If the user tells you to open a platform (like YouTube, Facebook, Instagram, or Calculator), set the "type" accordingly, and set the "response" to a friendly verbal confirmation like: "Sure, opening YouTube right now" or "Opening Instagram for you."
    3. Do not omit any properties. Output valid raw JSON.

    
    Type meanings:
    - "general": if it's factual or informational question.
    - "google-search": if user wants to search something on Google.
    - "youtube-search": if user wants to search something on Youtube.
    - "youtube-play": if user wants to directly play a video or song.
    - "calculator-open": if user wants to open a calculator.
    - "instagram-open": if user wants to open instagram.
    - "facebook-open": if user wants to open facebook.
    - "weather-show": if user wants to know weather.
    - "get-time": if user asks for current time.
    - "get-date": if user asks for today's date.
    - "get-day": if user asks what day it is.
    - "get-month": if user asks for the current month.  

    Important:
    - Use '${userName}' if someone asks who made you.
    - Do not wrap the output in markdown code blocks. Return raw valid JSON.

    now your userInput: ${command}`;

    // Making the call and forcing structural JSON layout configuration
    const result = await axios.post(apiUrl, {
      contents: [{
        parts: [{ text: prompt }]
      }],
      // 💡 Telling Gemini directly to respond ONLY with an explicit application/json configuration layout
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const aiText = result.data.candidates?.[0]?.content?.parts?.[0]?.text;
    return aiText;

  } catch (error) {
    // Log the true underlying Axios configuration/network breakdown
    console.error("Error inside gemini.js execution:", error.response?.data || error.message);
    // 💡 CRITICAL: Throw the error so your main controller's catch block handles the 500 cleanly
    throw error; 
  }
};

export default geminiResponse;






// // Instructions:
//     // - 'type': determine the intent of the user.
//     // - 'userInput': original sentence the user spoke. (Only remove your assistant name from userInput if it exists. If someone asks to search on google/youtube, userInput should only contain the query string text).
//     // - 'response': A short voice-friendly reply.



