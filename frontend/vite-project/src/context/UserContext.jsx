import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import Home from "../pages/Home";
export const userDataContext = createContext(null);

const UserContext = ({ children }) => {
  const serverUrl = "http://localhost:8000";

  const [userdata, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/current`,
        { withCredentials: true }
      );

      setUserData(result.data);
      console.log("USER:", result.data);
    } catch (error) {
      console.log("User fetch error:", error);
    }
  };

  const getGeminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        {command },
        { withCredentials: true }
      );
      return result.data;
    } catch (error) {
      console.log("Gemini API error",error);
      return null;
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
  serverUrl,
  userdata,
  setUserData,   // ✅ correct
  backendImage,
  setBackendImage,
  frontendImage,
  setFrontendImage,
  selectedImage,
  setSelectedImage,
  getGeminiResponse,
};

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
};

export default UserContext;