
// import { userDataContext } from '../context/userContext'
// import { useNavigate } from "react-router-dom";
// import React, { useContext, useEffect, useState, useRef } from 'react'

// import axios from 'axios';

// const Home = () => {
//   const navigate=useNavigate();
//   const {userdata,serverUrl, setUserData,getGeminiResponse}=useContext(userDataContext)
//   const [listening, setListening]=useState(false);
//   const isSpeakingRef=useRef(false)
//   const recognitionRef=useRef(null)
//   const synth=window.speechSynthesis

//   const handleLogOut=async ()=>{
//     try{
//        const result=await axios.get(`${serverUrl}/api/auth/logout`,
//         {withCredentials:true})
//         setUserData(null)
//         navigate("/signin")

//     }
//     catch(error){
//        setUserData(null)
//        console.log(error)
//     }
//   }
//   // const startRecognition=()=>{
//   //   try{
//   //     recognitionRef.current?.start();
//   //     setListening(true);

//   //   }
//   //   catch(error){
//   //     if(!error.message.includes("start")){
//   //       console.error("Recognition error:", error);
        
//   //     }
//   //   }
//   // }
//   const isListeningRef = useRef(false);

//     const startRecognition = () => {
//       const recognition = recognitionRef.current;

//       if (!recognition) return;

//       if (isListeningRef.current) {
//         console.log("Already listening, skipping start()");
//         return;
//       }

//       try {
//         recognition.start();
//         isListeningRef.current = true;
//         setListening(true);
//       } catch (error) {
//         if (error?.name !== "InvalidStateError") {
//           console.error("Recognition error:", error);
//         }
//       }
//     };
// const speak=(text)=>{
//   const utterence=new SpeechSynthesisUtterance(text)
//   isSpeakingRef.current=true
//   utterence.onend=()=>{
//     isSpeakingRef.current=false
//     // recognitionRef.current?.start()

//   } 

//   synth.speak(utterence)
// }

// const handleCommand=(data)=>{
//   const {type, userInput, response}=data
//   speak(response);

//   if(type==='google-search'){
//     const query=encodeURIComponent(userInput);
//     window.open(`https://www.google.com/search?q=${query}`, '_blank');
//   }
//   if(type==='calculator-open'){
//     window.open(`https://www.google.com/search?q=calculator`,
//       '_blank');
//   }
//   if(type==="instagram-open"){
//     window.open(`https://www.instagram.com/`, '_blank')
//   }
//   if(type==="facebook-open"){
//     window.open(`https://www.facebook.com/`, '_blank');
//   }
//   if(type==="weather-show"){
//     window.open(`https://www.google.com/search?q=weather`,
//       '_blank')
//   }
//   if(type === 'youtube-search' || type==='youtube-play'){
//     const query=encodeURIComponent(userInput);
//     window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
//   }
// }
// useEffect(() => {
//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;

//   const recognition = new SpeechRecognition();

//   recognition.continuous = true;
//   recognition.lang = "en-US";
//   recognitionRef.current=recognition
//   const isRecognizingRef={current:false}

//   const safeRecongition=()=>{
//     if(!isSpeakingRef.current && !isRecognizingRef.current){
//        try{
//         recognition.start();
//         console.log("Recongnition requested to start");
//       }
//       catch(err){
//         if(err.name!=="InvaildStateError"){
//           console.error("Start error:", err);
//         }
//       } 
//     }
    
//   }
//   recognition.onstart=()=>{
//     console.log("Recongnition started");
//     isRecognizingRef.current=true;
//     setListening(true);
//   }
//   recognition.onend=()=>{
//     console.log("Recongnition ended");
//     isRecognizingRef.current=false;
//     setListening(false);

//     if(!isSpeakingRef.current){
//       setTimeout(()=>{
//         safeRecongition();

//       }, 1000);
//     }
//   }

//   recognition.onerror=(event)=>{
//      console.warn("Recongnition error:", event.error);
//      isRecognizingRef.current=false;
//      setListening(false);
//      if(event.error !== "aborted" && !isSpeakingRef.current){
//       setTimeout(()=>{
//         safeRecongition();
//       }, 1000);
//      }
//   }

//   // recognition.onresult = async (e) => {
//   //   const transcript = e.results[e.results.length-1][0].transcript.trim();
//   //   console.log("heard:"+transcript);


//   //   if(transcript.toLowerCase().includes(userdata.assistantName.toLowerCase())){
//   //     console.log("calling stop");
//   //     recognition.stop()
//   //     isRecognizingRef.current=false
//   //     setListening(false)
//   //     const data= await getGeminiResponse(transcript)
//   //     handleCommand(data)
//   //   }
//   // };
//   recognition.onresult = async (event) => {
//   const text = event.results[0][0].transcript;

//   console.log("heard:", text);

//   recognition.stop();

//       try {
//         const res = await getGeminiResponse(text);

//         if (!res || !res.data) {
//           console.error("No response from backend");
//           return;
//         }

//         handleCommand(res.data);

//       } catch (error) {
//         console.error("Error:", error);
//       }
//     };
  
  
//   const fallback=setInterval(()=>{
//     if(!isSpeakingRef.current &&  !isRecognizingRef.current){
//       safeRecongition()
//     }
//   },10000)
//   safeRecongition()
//   return()=>{

//     recognition.stop()
//     setListening(false)
//     // setListeningRef.current=false
//     clearInterval(fallback)
    
//   }

  
// }, []);
//   // -----------------------------
//   // FEMALE VOICE SPEAK FUNCTION
//   // -----------------------------

 
//   return (

//     <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
//      flex flex-col justify-center items-center  cursor-pointer gap-[15px]'>
//       <button
          
//           className=" absolute mt-4 w-[150px] h-[60px] cursor-pointer bg-white text-black rounded-full text-xl top-[20px] right-[20px] font-semibold hover:scale-105 transition-all disabled:opacity-60"
//           onClick={handleLogOut}
//         >LogOut
//           {/* {loading ? "Loading..." : "Sign Up"} */}
//         </button>
//         <button
          
//           className=" absolute mt-4 w-[250px] h-[60px] mt-[30px] bg-white text-black  font-semibold top-[100px] right-[20px] rounded-full text-[19px]  hover:scale-105 transition-all disabled:opacity-60 px-[20px] py-[10px]"
//            onClick={()=>navigate("/customize")}
//         >
//           Customize your Assistant
//           {/* {loading ? "Loading..." : "Sign Up"} */}
//         </button>
//       <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden'>
//         <img src={userdata?.assistantImage} alt="" 
//         className='h-full object-cover rounded-4xl overflow-hidden
//          shadow-large'/>

//       </div>
//       <h1 className='text-white text-[18px]'>I'm {userdata.assistantName}</h1>
      
//     </div>
//   )
// }

// export default Home

import { userDataContext } from '../context/userContext';
import { useNavigate } from "react-router-dom";
import React, { useContext, useEffect, useState, useRef } from 'react';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const { userdata, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext);
  const [listening, setListening] = useState(false);
  
  const isSpeakingRef = useRef(false);
  const isRecognizingRef = useRef(false);
  const isNetworkErrorRef = useRef(false); 
  const recognitionRef = useRef(null);
  const restartTimeoutRef = useRef(null); // 💡 Tracks pending restarts to clear collision loops
  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  const safeRecognition = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognition.start();
        console.log("Speech recognition requested to start");
      } catch (err) {
        if (err.name !== "InvalidStateError") {
          console.error("Start error:", err);
        }
      }
    }
  };

  const speak = (text) => {
    if (!text) return;
    
    // Stop recognition immediately before speaking so the mic doesn't catch the speakers
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      isRecognizingRef.current = false;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    isSpeakingRef.current = true;

    utterance.onend = () => {
      isSpeakingRef.current = false;
      console.log("Finished talking, resuming listening...");
      
      // Clear any pending restarts that might have fired while speaking
      if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);

      if (!isNetworkErrorRef.current) {
        restartTimeoutRef.current = setTimeout(() => {
          safeRecognition();
        }, 400); // Tiny pause to avoid residual speaker audio pickup
      }
    };

    synth.speak(utterance);
  };

  const handleCommand = (data) => {
    if (!data) return;
    const { type, userInput, response } = data;
    
    speak(response);

    // Intent execution routes
    if (type === 'google-search') {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, '_blank');
    }
    if (type === 'calculator-open') {
      window.open(`https://www.google.com/search?q=calculator`, '_blank');
    }
    if (type === "instagram-open") {
      window.open(`https://www.instagram.com/`, '_blank');
    }
    if (type === "facebook-open") {
      window.open(`https://www.facebook.com/`, '_blank');
    }
    if (type === "weather-show") {
      window.open(`https://www.google.com/search?q=weather`, '_blank');
    }
    if (type === 'youtube-search' || type === 'youtube-play') {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
    }
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("Web Speech API is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      console.log("Recognition started");
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      console.log("Recognition ended");
      isRecognizingRef.current = false;
      setListening(false);

      // 💡 FIX: Clear any previously scheduled restarts so multiple timers don't run simultaneously
      if (restartTimeoutRef.current) {
        clearTimeout(restartTimeoutRef.current);
      }

      // Only restart if the assistant isn't actively speaking out loud
      if (!isSpeakingRef.current) {
        const restartDelay = isNetworkErrorRef.current ? 5000 : 1000;
        if (isNetworkErrorRef.current) {
          console.log("Network error cooling down... Delaying restart by 5s.");
        }
        
        restartTimeoutRef.current = setTimeout(() => {
          isNetworkErrorRef.current = false; // Reset error flag right before execution retry
          safeRecognition();
        }, restartDelay);
      }
    };

    recognition.onerror = (event) => {
      console.warn("Recognition error encountered:", event.error);
      
      if (event.error === "network") {
        isNetworkErrorRef.current = true;
      }
      // 💡 Note: We do not manage listening/recognizing states or call safeRecognition here anymore.
      // Let the browser naturally trigger 'onend' immediately following the error to handle cleanup.
    };

    recognition.onresult = async (event) => {
      const latestResultIndex = event.results.length - 1;
      const text = event.results[latestResultIndex][0].transcript.trim();

      console.log("Heard sentence:", text);

      // Stop engine processing immediately while loading backend results
      recognition.stop();
      isRecognizingRef.current = false;

      try {
        const res = await getGeminiResponse(text);
        console.log("Context baseline returned:", res);

        if (!res) {
          console.error("No response payload received from context utility");
          return;
        }

        handleCommand(res);

      } catch (error) {
        console.error("Error communicating with assistance proxy:", error);
      }
    };

    // Fallback scanner handles deep idle states safety checks safely
    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizingRef.current && !isNetworkErrorRef.current) {
        safeRecognition();
      }
    }, 12000);

    safeRecognition();

    return () => {
      if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
      recognition.stop();
      synth.cancel(); // Stop speaking if component unmounts
      clearInterval(fallback);
    };
  }, []);

  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex flex-col justify-center items-center cursor-pointer gap-[15px]'>
      <button
        className="absolute mt-4 w-[150px] h-[60px] cursor-pointer bg-white text-black rounded-full text-xl top-[20px] right-[20px] font-semibold hover:scale-105 transition-all"
        onClick={handleLogOut}
      >
        LogOut
      </button>
      <button
        className="absolute mt-4 w-[250px] h-[60px] mt-[30px] bg-white text-black font-semibold top-[100px] right-[20px] rounded-full text-[19px] hover:scale-105 transition-all px-[20px] py-[10px]"
        onClick={() => navigate("/customize")}
      >
        Customize your Assistant
      </button>
      
      <div className={`w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl border-4 ${listening ? 'border-cyan-400 shadow-[0_0_20px_#22d3ee]' : 'border-transparent'} transition-all duration-300`}>
        <img src={userdata?.assistantImage} alt="Assistant" className='h-full object-cover w-full shadow-large'/>
      </div>
      
      <h1 className='text-white text-[18px]'>
        {listening ? "Listening..." : `I'm ${userdata?.assistantName}`}
      </h1>
    </div>
  );
};

export default Home;