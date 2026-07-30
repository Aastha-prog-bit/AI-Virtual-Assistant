import User from "../models/user.model.js";
import moment from "moment/moment.js";
// Make sure to import your Cloudinary utility function!
import { uploadOnCloudinary} from "../config/cloudinary.js"; // Adjust this path to match your folder structure
import geminiResponse from "../gemini.js";
import { response } from "express";

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(400).json({ message: "user not found" });
        }
        return res.status(200).json(user);
    } catch (error) {
        return res.status(400).json({ message: "get current user error" });
    }
};

export const updateAssistant = async (req, res) => {
    try {
        const { assistantName, imageUrl } = req.body;
        
        // 1. Changed 'const' to 'let' so it can be assigned inside the if/else blocks
        let assistantImage; 

        if (req.file) {
            // Ensure req.file.path exists before trying to upload
            assistantImage = await uploadOnCloudinary(req.file.path);
        } else {
            assistantImage = imageUrl;
        }

        const user = await User.findByIdAndUpdate(
            req.userId, 
            { assistantName, assistantImage }, 
            { new: true }
        ).select("-password");

        return res.status(200).json(user);
    } catch (error) {
        // Logging the actual error in your terminal is highly recommended for debugging
        console.error("Update Assistant Error:", error); 
        return res.status(400).json({ message: "update Assistant error" });
    }
};


export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;
    
    if (!command) {
      return res.status(400).json({ response: "No command provided" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ response: "User not found" });
    }

    const userName = user.name;
    const assistantName = user.assistantName;

    // Call Gemini ONCE
    let result = await geminiResponse(command, assistantName, userName);
    console.log("Gemini returned raw:", result);

    if (!result) {
      return res.status(500).json({ response: "No response from AI" });
    }

    // Extract text safely based on return structure
    let responseText = "";
    if (typeof result === "string") {
      responseText = result;
    } else if (result.data) {
      responseText = result.data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else if (result.candidates) {
      responseText = result.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    // 💡 FIXED: Now cleanly running regex on the parsed text string variable!
    const jsonMatch = responseText.match(/{[\s\S]*}/);
    
    if (!jsonMatch) {
      console.log("No JSON structure matched in response string.");
      return res.status(400).json({
        response: "Sorry, I can't understand",
      });
    }

    let gemResult;
    try {
      gemResult = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error("JSON parsing error:", parseError);
      return res.json({
        type: "general",
        userInput: command,
        response: "I encountered a parsing problem on my response structure."
      });
    }

    // 💡 Enhancement: Normalize input characters to prevent case matching drops
    const type = gemResult.type ? gemResult.type.toLowerCase().trim() : "general";

    switch (type) {
      case "get-date":
        return res.json({
          type,
          userInput: gemResult.userInput || command,
          response: `Current date is ${moment().format("YYYY-MM-DD")}`,
        });

      case "get-time":
        return res.json({
          type,
          userInput: gemResult.userInput || command,
          response: `Current time is ${moment().format("hh:mm A")}`,
        });

      case "get-day":
        return res.json({
          type,
          userInput: gemResult.userInput || command,
          response: `Today is ${moment().format("dddd")}`,
        });

      case "get-month":
        return res.json({
          type,
          userInput: gemResult.userInput || command,
          response: `This month is ${moment().format("MMMM")}`,
        });

      case "google-search":
      case "youtube-search":
      case "youtube-play":
      case "general":
      case "calculator-open":
      case "instagram-open":
      case "facebook-open":
      case "weather-show":
        return res.json({
          type,
          userInput: gemResult.userInput || command,
          response: gemResult.response || "Sure, handling that request for you.",
        });

      default:
        return res.status(400).json({
          response: "I didn't understand that command.",
        });
    }

  } catch (error) {
    console.error("ask assistant error:", error);
    return res.status(500).json({
      response: "ask assistant error",
      details: error.message
    });
  }
};


// export const askToAssistant = async (req, res) => {
//   try {
//     const { command } = req.body;
    
//     if (!command) {
//       return res.status(400).json({ response: "No command provided" });
//     }

//     const user = await User.findById(req.userId);

//     if (!user) {
//       return res.status(404).json({ response: "User not found" });
//     }

//     const userName = user.name;
//     const assistantName = user.assistantName;

//     // Call Gemini ONCE
//     let result = await geminiResponse(
//       command,
//       assistantName,
//       userName
      
//     );

//     console.log("Gemini returned:", result);

//     if (!result) {
//       return res.status(500).json({ response: "No response from AI" });
//     }

//     // Extract JSON from response
//     let responseText = "";
//     if (typeof result === "string") {
//       responseText = result;
//     } else if (result.data) {
//       // If it's a raw Axios response object
//       responseText = result.data.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     } else if (result.candidates) {
//       // If it's a direct Google payload object
//       responseText = result.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }
//     const jsonMatch = result.match(/{[\s\S]*}/);
    
//     if (!jsonMatch) {
//       return res.status(400).json({
//         response: "Sorry, I can't understand",
//       });
//     }

//     // const gemResult = JSON.parse(jsonMatch[0]);
//     let gemResult;
//     try {
//       gemResult = JSON.parse(jsonMatch[0]);
//     } catch (parseError) {
//       console.error("JSON parsing error:", parseError);
//       return res.json({
//         type: "general",
//         userInput: command,
//         response: "I encountered a parsing problem on my response structure."
//       });
//     }
//     const type = gemResult.type;

//     switch (type) {
//       case "get-date":
//         return res.json({
//           type,
//           userInput: gemResult.userInput,
//           response: `Current date is ${moment().format("YYYY-MM-DD")}`,
//         });

//       case "get-time":
//         return res.json({
//           type,
//           userInput: gemResult.userInput,
//           response: `Current time is ${moment().format("hh:mm A")}`,
//         });

//       case "get-day":
//         return res.json({
//           type,
//           userInput: gemResult.userInput,
//           response: `Today is ${moment().format("dddd")}`,
//         });

//       case "get-month":
//         return res.json({
//           type,
//           userInput: gemResult.userInput,
//           response: `This month is ${moment().format("MMMM")}`,
//         });

//       case "google-search":
//       case "youtube-search":
//       case "youtube-play":
//       case "general":
//       case "calculator-open":
//       case "instagram-open":
//       case "facebook-open":
//       case "weather-show":
//         return res.json({
//           type,
//           userInput: gemResult.userInput || command,
//           response: gemResult.response,
//         });

//       default:
//         return res.status(400).json({
//           response: "I didn't understand that command.",
//         });
//     }

//   } catch (error) {
//     console.error("ask assistant error:", error);
//     return res.status(500).json({
//       response: "ask assistant error",
//     });
//   }
// };

