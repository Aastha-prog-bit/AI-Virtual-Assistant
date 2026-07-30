import React, { useContext, useState } from 'react'
import { userDataContext } from '../context/userContext'
import { IoMdArrowBack } from "react-icons/io";
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import Home from './Home';
const Customize2 = () => {
    const {
    userdata,
    backendimage,
    selectedImage,
    serverUrl,
    setUserData
    } = useContext(userDataContext);
    const [loading,setLoading]=useState(false)
    const [assistantName,setAssistantName]=useState(userdata?.assistantName || "")
    // const serverUrl = "http://localhost:8000";
    const navigate=useNavigate()
    const handleUpdateAssistant = async () => {
        setLoading(true)
        try {
            let formData = new FormData();

            formData.append("assistantName", assistantName);

            if (!backendimage) {
            formData.append("imageUrl", selectedImage);
            }

            const result = await axios.post(
            `${serverUrl}/api/user/update`,
            formData,
            { withCredentials: true }
            );
            setLoading(false)

            console.log(result.data);

            setUserData(result.data);
            navigate("/")
            
        } catch (error) {
            setLoading(false)
            console.log(error);
        }
    }
    // const handleUpdateAssistant = async () => {
    //     try {
    //         setLoading(true);

    //         let formData = new FormData();
    //         formData.append("assistantName", assistantName);

    //         if (!backendimage) {
    //         formData.append("imageUrl", selectedImage);
    //         }

    //         const result = await axios.post(
    //         `${serverUrl}/api/user/update`,
    //         formData,
    //         { withCredentials: true }
    //         );

    //         console.log(result.data);

    //         setUserData(result.data.user); // or result.data, depending on API response

    //         navigate("/");
    //     } catch (error) {
    //         console.log(error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
     flex flex-col justify-center items-center p-[20px] gap-[20px] relative'>
        <IoMdArrowBack  className='absolute top-[30px] left-[30px]
        text-white w-[25px] h-[25px] cursor-pointer ' onClick={()=> navigate("/customize")}/> 
        <h1 className='text-white text-[30px] text-center '>Enter Your <span className='text-blue-200'>Assistant Name</span></h1>
       <input
          type="text"
          placeholder="eg. shifra"
          className="w-full max-w-[600px] h-[65px] bg-transparent border-2 border-white rounded-2xl text-white placeholder-gray-300 px-[20px] outline-none"
          required  onChange={(e)=>setAssistantName(e.target.value)} value={assistantName}
          
          
        />
        {/* {assistantName &&  <button className="mt-4 w-[350px] h-[60px] cursor-pointer bg-white text-black rounded-full text-xl font-semibold hover:scale-105 transition-all disabled:opacity-60"
         disabled={loading} onClick={()=>{
            
            handleUpdateAssistant()
        }}>
         {!loading ? "Finally Create Your Assistant" : "Loading..."
        }
         </button> 
        } */}
        <button
            className="mt-4 w-[350px] h-[60px] cursor-pointer bg-white text-black rounded-full text-xl font-semibold hover:scale-105 transition-all disabled:opacity-60"
            disabled={loading}
            onClick={handleUpdateAssistant}
            >
            {!loading ? "Finally Create Your Assistant" : "Loading..."}
        </button>
       
    </div>
  )
}

export default Customize2
