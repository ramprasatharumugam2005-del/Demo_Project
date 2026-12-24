import { useEffect, useState } from "react"
import axios from "axios"


const API_URL = (`http://localhost:5000/api/users`)

function Users(){
const [users,setusers]=useState([])
const [name,setname]=useState("")
const [email,setemail]=useState("")
const [error,seterror]=useState("")


useEffect(()=>{
  fetchUsers();
},[])

const fetchUsers = async()=>{
  try {
    const response = await axios.get(API_URL)
    setusers(response.data)
  } catch (error) {
    console.error("Data not Fetch",error)
    seterror("Failed to load users.");
  }
}

const handleSubmit=(async(Event)=>{
  Event.preventDefault()
  seterror("")

  if(!name.trim()||!email.trim()){
    seterror("Name & Email are Required")
  return
  }

  try {
    const response = await axios.post(API_URL,{name,email})
    setusers((prevUsers)=>[...prevUsers,response.data])
    alert("successfully saved")
    setname("")
    setemail("")
  } catch (error) {
    console.error("Error adding Users:",error) 
    seterror("Failed to add user.");
  }
})

  return(
    <div style={{padding:"10px 20px"}}>
      <h3 style={{textAlign:"center"}}>Users Management System</h3><br/>
      <form onSubmit={handleSubmit} style={{border:"1px solid black",borderRadius:"10px",
        padding:"10px 20px",backgroundColor:"lightgray",textAlign:'center',width:"40%",margin:"0px auto"}}>
        <h2 style={{textAlign:"center"}}>Add Users</h2><hr/>
        {error && <p style={{color:"red"}} >{error}</p>}<br/>
        <label style={{fontFamily:'fangsong'}}>Name: </label>
        <input type="text" value={name} placeholder="Enter a Name" style={{borderRadius:"10px",padding:"5px 10px"}} onChange={(Event)=>setname(Event.target.value)}/><br/><br/>
        <label>Email: </label>
        <input type='email' value={email} placeholder="Enter a Email"  style={{borderRadius:"10px",padding:"5px 10px"}} onChange={(Event)=>setemail(Event.target.value)}/><br/><br/>
        <button type='submit' style={{borderRadius:"10px",padding:"5px 10px",backgroundColor:"green",color:"white"}}>ADD</button>
      </form><br/><hr/>
      <h2 style={{textAlign:"center"}}>Users Table</h2>
      <table style={{margin:"0px auto",border:"2px solid black",borderCollapse:"collapse",marginTop:"50px"}}>
        <thead style={{backgroundColor:"gray"}}>
          <tr>
            <th style={{border:"1px solid black",padding:"10px 12px"}}>UserId</th>
            <th style={{border:"1px solid black",padding:"10px 12px"}}>Users</th>
            <th style={{border:"1px solid black",padding:"10px 12px"}}>Email</th>
          </tr>
        </thead>
        <tbody style={{backgroundColor:"lightgray"}}>
          {users.map((user)=>(
          <tr key={user.id}>
            <td style={{border:"1px solid black",padding:"10px 50px"}}>{user.id}</td>
            <td style={{border:"1px solid black",padding:"10px 50px"}}>{user.name}</td>
            <td style={{border:"1px solid black",padding:"10px 50px"}}>{user.email}</td>
          </tr>
        ))}
        </tbody> 
      </table>
    </div>

  )
}
export default Users





// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/users';

// function users() {
//   const [users, setUsers] = useState([]);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get(API_URL);
//       setUsers(response.data);
//     } catch (error) {
//       console.error('Error fetching users:', error);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name || !email) return;

//     try {
//       const response = await axios.post(API_URL, { name, email });
//       setUsers([...users, response.data]);
//       setName('');
//       setEmail('');
//     } catch (error) {
//       console.error('Error adding user:', error);
//     }
//   };

//   return (
//     <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
//       <h2>Users List</h2><br/>

//       <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
//         <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ marginRight: '0.5rem' }}/><br/>
//         <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ marginRight: '0.5rem' }}/><br/><br/>
//         <button type="submit">Add User</button>
//       </form>

//       <table style={{border:"1px solid black",margin:"0 auto",borderCollapse:'collapse',padding:"8px 10px"}}>
//         <thead>
//           <tr>
//             <th style={{border:"1px solid black"}}>Name</th>
//             <th style={{border:"1px solid black"}}>Email</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user)=>(
//              <tr key={user.id}>
//             <td style={{border:"1px solid black"}}>{user.name}</td>
//             <td style={{border:"1px solid black"}}>{user.email}</td>
//           </tr>
//           ))}        
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default users;