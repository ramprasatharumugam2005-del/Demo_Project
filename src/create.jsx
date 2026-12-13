//  import CustomButton from "./ReusableComponent"

import { useEffect, useState } from "react"
import axios from 'axios'

 function Create() {

const empty_value={
  empname:"",
  email:"",
  role:""

  }

const[employee,setemployee]=useState([])

const [loading,setloading]=useState(true)

const [error,seterror]=useState("")

const [formdata,setformdata] = useState({
  empname:"",
  email:"",
  role:""
})
const [formError,setformerror]=useState("")

const [search,setsearch] =useState("")

const [editId,setEditingId]=useState(null)

const filteremp = employee.filter(filt=>
  filt.empname.toLowerCase().includes(search.toLowerCase())
)

const handlechange = (Event)=>{
  const{name,value}=Event.target;
 setformdata({
  ...formdata,
  [name]:value
 })
}



const handleEdit =(emp)=>{
  setEditingId(emp.id)
  setformdata({empname:emp.empname ?? "",
    email:emp.email ?? "" ,
    role:emp.role ?? "",
  }) 
}

 const handleDelete= (id)=>{
  setemployee(
    employee.filter((empl)=>empl.id !== id)
  )
 }

 const handlereset =()=>{
  setformdata(empty_value)
  setformerror("")
 }

const nameRegex = /^[A-Za-z\s]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const handlesubmit = (Event)=>{
  Event.preventDefault();
  setformerror("");

  if(!formdata.empname.trim() || !formdata.email.trim() || !formdata.role.trim() ){
    setformerror("Fill all the fields")
    return;
  }

  if(!nameRegex.test(formdata.empname)){
    setformerror("Enter At least two Characters in EmpName ")
    return;
  }
  
  
  if(!emailRegex.test(formdata.email)){
    setformerror("Invalid  email")
    return;
  }
  
  if(editId != null){
    setemployee((prev)=>
    prev.map((emp)=>
      emp.id === editId ? {...emp,...formdata}:emp
    ))
    setEditingId(null)
  }else{
    setemployee([...employee,{id: Date.now(),...formdata}]);
  } 
  
  alert("Submitted Sucessufully")

  setformdata({
  empname:"",
  email:"",
  role:"",
})
}

useEffect(()=>{
  axios.get("https://jsonplaceholder.typicode.com/users")
  .then((response)=>{
    const formatteddata = response.data.map(user=>({
      id:user.id,
      empname:user.name,
      email:user.email,
      role:user.company?.bs
    }))
    setemployee(formatteddata);
    setloading(false)
  })
  .catch((err)=>{
    seterror(err.message)
    setloading(false)
  })
},[])


if(loading)return<p>Loadinggg....</p>

  return (
    <div >
      <h5 style={{color:'red'}}>{error}</h5>
      <h2>Employee Management</h2>
      <form style={{backgroundColor:'lightgrey', border:'2px solid', padding:"20px",width:'50vh'}} onSubmit={handlesubmit}>
      <label style={{fontFamily:'cursive'}}>EmpName:</label>
      <input type="text" placeholder="Enter a Name" name="empname" style={{marginLeft:'5px'}} value={formdata.empname} onChange={handlechange} /><br/><br/>
      <label style={{fontFamily:'cursive'}}>Email:</label>
      <input type="email" placeholder="Enter a Email" name="email" style={{marginLeft:'39px'}} value={formdata.email} onChange={handlechange}/><br/><br/>
      <label style={{fontFamily:'cursive'}}>Role:</label>
      <input type="text" placeholder="Enter a Role" name="role" style={{marginLeft:'45px'}} value={formdata.role} onChange={handlechange}/>
      <button type="submit" style={{backgroundColor:"green",borderRadius:'8px',padding:'10px',color:'white',margin:'20px 30px '}}>{editId != null ? "UPDATE" : "ADD"}</button>
      <button style={{backgroundColor:"navy",borderRadius:'8px',padding:'10px',color:'white'}} type="reset" onClick={handlereset}>RESET
      </button><br/><br/>
      
      {/* <CustomButton text="Cancel" backgroundColor="orange" onClick={()=>console.log("cancelled")}/> */}
      </form>
      {formError && <p style={{ color: "red" }}>{formError}</p>}
      <br/>
      <div>
        <input type="search" placeholder="Search by a name.... " style={{borderRadius:'13px',padding:'8px'}} onChange={(Event)=>setsearch(Event.target.value)}/>
      </div><br/>
     <div>
      <table style={{border:'1px solid',bordecollpase:"collpase"
      }}>
        <thead>
          <tr style={{padding:"10px",backgroundColor:"lightgrey"}}>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteremp.map((emp)=>(
            <tr key={emp.id}>
              <td>{emp.empname}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
              <td >
                <button onClick={()=>handleEdit(emp)} style={{backgroundColor:'orange'}}>EDIT</button>
                </td>
                <td>
                  {/* <CustomButton text="Delete" backgroundColor="red" onClick={()=>handleDelete(emp.id) }/> */}
                <button onClick={()=>handleDelete(emp.id)} style={{backgroundColor:'red'}}>DELETE</button>
              </td>
          </tr>
          ))}
        </tbody>
      </table>
     </div>
      
    </div>
  )
}
export default Create





// practice

// import { useEffect, useState } from "react"
// import axios from "axios"


// function Create() {
//   const [formdata,setformdata] = useState({
//     empname:"",
//     email:"",
//     role:""
//   })
//   const [employee,setemployee] =useState([])

//   // const [editId,setEditId] =useState(null)
//   const [search,setsearch]=useState("")

//   const [formerror,setformerror] =useState("")
//   const [successmsg,setsucessmsg] =useState("")


// const handlechange = ((Event)=>{
//   const{name,value}=Event.target;
//   setformdata({
//     ...formdata,
//     [name]:value
//   })
// })

// const nameRegex = /^[A-Za-z\s]{3,}$/;
// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// const handlesubmit =((Event)=>{
//   Event.preventDefault();
//   setformerror("");
//   setTimeout(() => {
//     setsucessmsg("");
//   }, 1000);
  

//   if(!formdata.empname?.trim() ||  !formdata.email?.trim() || !formdata.role?.trim()){
//     setformerror("Fill the Fields")
//     return;
//   }

//   if(!nameRegex.test(formdata.empname)){
//     setformerror("At least type 3 Characters in Name")
//     return;
//   }

//   if(!emailRegex.test(formdata.email)){
//     setformerror("Enter a Valid Email")
//     return;
//   }

//   setemployee([
//     ...employee,{
//       id:Date.now(),
//       ...formdata
//     }

//   ])
//   setformdata({
//     empname:"",
//     email:"",
//     role:""
//   })

//   setformerror("")
//   setsucessmsg("sucessfully valid!")

// })

// const handleEdit = (emp) => {
//     setformdata({
//       empname: emp.empname,
//       email: emp.email,
//       role: emp.role
//     });
//     // setEditId(emp.id); //It saves the unique id of that
//     //                     // specific employee into your editId state.
//     // setformerror("");
//     // setsucessmsg("");
//   };

// const employeefilter = employee.filter(emp =>
//   emp.empname.toLowerCase().includes(search.toLowerCase())
//   )
// const handledelete = (id) => {
//   setemployee(employee.filter((empl)=> empl.id !== id))
// }

// useEffect (()=>{
//   const fetchdata = async ()=>{
//     try {
//       const response = await axios.get("https://jsonplaceholder.typicode.com/users")
//       setemployee(response.data.map((res)=>({
//         id:res.id,
//         empname:res.name,
//         email:res.email,
//         role:res.company?.bs,
//       })))
      
//     } catch (error) {
//       console.error(error)
      
//     }
//   }
//   fetchdata();
// },[])

// return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <h3>Employee Management</h3>
//         {formerror &&<h5 style={{color:'red'}}>{formerror}</h5>}
//         {successmsg &&<h5 style={{color:"green"}}>{successmsg}</h5>}
//         <label>Name:</label>
//         <input type="text" name="empname" value={formdata.empname} placeholder="Enter a Name " onChange={handlechange} /><br/><br/>
//         <label>Email:</label>
//         <input type="email" name="email" value={formdata.email} placeholder="Enter a Email" onChange={handlechange}/><br/><br/>
//         <label>Role: </label>
//         <input type="text" name="role" value={formdata.role} placeholder="Enter a Role" onChange={handlechange}/><br/><br/>
//         <button type="submit" style={{backgroundcolor:'lightgreen'}}>Submit</button>
//       </form><br/><br/>

//       <input type="text" value={search} placeholder="Search by a name..." onChange={(Event)=>setsearch(Event.target.value)}/><br/><br/>

//       <table style={{ border: "2px solid", borderCollapse:"collapse" }}>
//         <thead>
//           <tr>
//             <th style={{border:'1px solid black', padding:'8px',backgroundColor:'lightgrey' }}>Name</th>
//             <th style={{border:'1px solid black', padding:'8px',backgroundColor:'lightgrey' }}>Email</th>
//             <th style={{border:'1px solid black', padding:'8px',backgroundColor:'lightgrey' }}>Role</th>
//             <th style={{border:'1px solid black', padding:'8px',backgroundColor:'lightgrey' }}>Action</th>
           
//           </tr>
//         </thead>
//         <tbody>
//           {employeefilter.length > 0 ?(
//           employeefilter.map((emp)=>(
//             <tr key={emp.id}>
//               <td style={{border:'1px solid black', padding:'8px' }}>{emp.empname}</td>
//               <td style={{border:'1px solid black', padding:'8px' }}>{emp.email}</td>
//               <td style={{border:'1px solid black', padding:'8px' }}>{emp.role}</td>
//               <td style={{border:'1px solid black', padding:'8px' }}>
//                 <button style={{backgroundColor:"orange"}} onClick={()=>handleEdit(emp)}>EDIT</button>
                
//                 <button style={{marginLeft:"3px", backgroundColor:"red"}} onClick={()=>handledelete(emp.id)}>DELETE</button>
//               </td>
//             </tr>
//           ))
//         ):(
//           <tr>
//             <td colSpan={5} style={{color:"red",textAlign:"center",padding:"20px"}}>No data found</td>
//           </tr>
//         )
        
//         }
//         </tbody>
//       </table>
//     </div>
//   )
// }
// export default Create




// import { useState } from "react";


// function Create() {
//   const[students,setStudents] =useState([])
//   const [name, setName] = useState();
//   const [age, setAge] = useState();
//   const [editId,setEditId] = useState(null);
//   const [search,setSearch] = useState("");

//   // CREATE and UPDATE
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!name || !age) return;

//     if (editId !== null)
//       {setStudents(students.map((student) => student.id === editId ? 
//         { ...student, 
//           name, age } :student
//       ));
//       setEditId(null);
//     } else {
//       setStudents([
//         ...students,
//         {
//           id: Date.now(),
//           name,
//           age,
//         },
//       ]);
//     }

//     setName("");
//     setAge("");
//   };

//   // update
//   const handleEdit = (student) => {
//     setEditId(student.id);
//     setName(student.name);
//     setAge(student.age);
    
//   };

//   // Delete
//   const handleDelete = (id) => {
//     setStudents(students.filter((student) => student.id !== id)
//     );
//   };

//   // search
//   const cfilter = students.filter((stud)=>{
//      const matchsearch=stud.name.toLowerCase().includes(search.toLowerCase());
//     return matchsearch;

//   });
    
  
   
  
//       return (
//         <div className="cdiv">
//           <form onSubmit={handleSubmit} className="cform">
//             <h2>Fill the fields</h2>
//             <label style={{fontWeight:'bold'}}>Name </label>
//             <input type="text" placeholder="Enter a name" value={name} onChange={(Event)=>setName(Event.target.value)}/><br/><br/>
//              <label style={{fontWeight:'bold'}}>Age </label>
//             <input type="number" placeholder="Enter a age" value={age} onChange={(Event)=>setAge(Event.target.value)}/><br/><br/>
//             <button className="btnupd">{editId !== null ? "Update" : "Add Student"}</button>
//              </form><hr/>
//           <div>
//           <h2>Students List</h2>
//              <input type="text" placeholder="search" value={search} onChange={(Event)=>setSearch(Event.target.value)}/><br/><br/>
//           <table className="stable">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Age</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {cfilter.map((student) => (
//                  <tr key={student.id}>
//                   <td>{student.name}</td>
//                   <td>{student.age}</td>
//                   <td>
//                     <button className="btnedt" onClick={()=>handleEdit(student)} >Edit</button>
//                     <button className="btndel" onClick={()=>handleDelete(student.id)}>Delete</button>
//                   </td>
//               </tr>
//               ))}
//             </tbody>
//           </table>
//           </div>
//         </div>
//       );
//     }
//     export default Create ;
