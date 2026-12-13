import axios from 'axios'

import {useEffect, useState} from 'react'

function Useeffect() {
  const[blog,setblog]=useState([])
  const[loading,setloading]=useState(true)

useEffect(()=>{
  axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then((Response)=>{
    setblog(Response.data)
    setloading(false)
  })
  .catch((error)=>{
  console.error(error)
  setloading(false)
  })
},[])
if (loading)
  return <p>loading.....</p>

  return (
    <div>
      <ul>
        {blog.map((blo)=>(
          <li key={blo.id}>
            <p>{blo.id}</p>
            <h3>{blo.title}</h3>
            <h6>{blo.body}</h6>
          </li>
        )
        )}
      </ul>
      
    </div>
  )
}
export default Useeffect


// https://jsonplaceholder.typicode.com/posts?_limit=5



// import { useEffect, useState } from "react"


//  function Useeffect() {
//     const[count,setcount]=useState(0)

//     useEffect(()=>{
//         document.title='set ${count}times';

        
//     },[count]);


//   return (
//     <div>
//         <button type="button" onClick={()=>setcount(count + 1)}>click:{{count}}</button>
//     </div>
//   )
// }
// export default Useeffect


// import { useState } from "react"

//  function Demo() {
//     const data=[
//         {id:"1",name:"Priya",role:"Tl"},
//         {id:"2",name:"ram",role:"Developer"},
//         {id:"3",name:"Sree",role:"Admin"}
        
//     ]

//     const [search,setsearch]=useState("")
//     const [option,setoption]=useState("ALL")
//     const [sortvalue,setsortvalue]=useState(true)

//     const datafilter = data.filter((dat)=>{
//         const searchmatch = dat.name.toLowerCase().includes(search.toLowerCase())
//         const optionmatch = option === 'ALL' || dat.role.toLowerCase() === option.toLowerCase()
//         return searchmatch && optionmatch
//     })

//     .sort((a,b)=>{
//         if(sortvalue){
//           return a.name.localeCompare(b.name);
//         }
//         else{
//             return b.name.localeCompare(a.name);
//         }
//     })



//   return (
//     <div>
//         <form>
//          <input type="text" value={search} placeholder="Search a name" onChange={(Event)=>setsearch(Event.target.value)}/><br/><br/>
//          <select value={option} onChange={(Event)=>setoption(Event.target.value)}>
//             <option value="ALL">All</option>
//             <option value="Developer">Developer</option>
//             <option value="Admin">ADMIN</option>
//             <option value="TL">TL</option>
//          </select><br/><br/>
//          <button type="button"  onClick={()=>setsortvalue(!sortvalue)}>sort:{sortvalue ? "A-Z" : "Z-A"}</button>
//         </form>
//         <table>
//             <thead>
//                 <tr>
//                     <td>id</td>
//                     <td>name</td>
//                     <td>role</td>
//                 </tr>
//             </thead>
//             <tbody>
//                 {datafilter.length === 0 ?(
//                  <tr>
                
//                     <td>
//                         <p style={{color:"red"}}>user not found</p>
//                     </td>
//                     </tr>
//                 ):(
//                 datafilter.map((datafilt)=>(
//                     <tr key={datafilt.id}>
//                     <td>{datafilt.id}</td>
//                     <td>{datafilt.name}</td>
//                     <td>{datafilt.role}</td>
//                 </tr>
//                 ))
//             )}
//             </tbody>
//         </table>
//     </div>
//   )
// }
// export default Demo