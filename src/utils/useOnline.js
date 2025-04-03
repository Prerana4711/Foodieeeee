import { useState,useEffect } from "react";



const useOnline = () => {
    const [isOnline,setIsOnline] = useState(true);
    const onlinehandler=()=>{
        setIsOnline(true);
    }
    const offlinehandler=()=>{
        setIsOnline(false);
    }
    useEffect(()=>{
        window.addEventListener('online',onlinehandler)
        window.addEventListener('offline', offlinehandler)
        return ()=>{
            window.removeEventListener('online',onlinehandler)
            window.removeEventListener('offline',offlinehandler)
        }
    },[])
   
  return isOnline;
  
  
}

export default useOnline
