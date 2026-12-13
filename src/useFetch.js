import { useEffect, useState } from "react"
import axios from "axios"

 function useFetch(url) {

  const[data,setdata]=useState([])
  const[load,setload]=useState(false)
  const[error,seterror]=useState("")

  useEffect(()=>{
    const fetchdata = async ()=>{
      setload(true)
      seterror("")
      try{
        const response =await axios.get(url)
        // await new Promise((resolve) => setTimeout(resolve,1000))
        setdata(response.data)
      }
      catch(err){
        seterror(err.message)
      }
      finally{
      setload(false)
    }
    }
    if(url)
    fetchdata()
    
  },[url])
  
  return{data,load,error}
}
export default useFetch