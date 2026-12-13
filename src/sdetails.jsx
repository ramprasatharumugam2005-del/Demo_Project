import { useState } from "react";


function Sdetails() {
  const details = [
    { id: 1, name: "Ram", role: "Developer" },
    { id: 2, name: "Sri", role: "HR" },
    { id: 3, name: "Priya", role: "Developer" },
    { id: 4, name: "Naveen", role: "Devops" },
  ];

  const [search, setSearch] = useState("");
  const [select, setSelect] = useState("All");
  const [sortAsc, setSortAsc] = useState(true);

  const sfilter = details.filter((detail) => {
      const matchesSearch = detail.name.toLowerCase().includes(search.toLowerCase());
      const matchesRole = select === "All" || detail.role.toLowerCase() === select.toLowerCase();
      return matchesSearch && matchesRole 
    })

    .sort((a, b) => {
      if (sortAsc) {
      return a.name.localeCompare(b.name); 
       } else {
         return b.name.localeCompare(a.name);
       }
    });

  return (
    <div>
      <input type="text" placeholder="search" style={{margin:'15px',borderRadius:'10px'}}
       value={search} onChange={(event) => setSearch(event.target.value)}/>

      <select style={{margin:'15px',borderRadius:'10px',padding:'3px'}} value={select} onChange={(event) => setSelect(event.target.value)}>
        <option value="All">All</option>
        <option value="developer">Developer</option>
        <option value="HR">HR</option>
        <option value="Devops">Devops</option>
      </select>

      <button style={{margin:'15px',borderRadius:'10px',padding:'3px'}}  onClick={() => setSortAsc(!sortAsc)}>Sort: {sortAsc ? "A-Z" : "Z-A"}</button>

      <table className="">
           <thead>
            <tr style={{color:'green'}}>
            <td>Name</td>
            <td>Role</td>
          </tr>
        </thead>  
         
       <tbody>
        {sfilter.map((filter) => (
            <tr key={filter.id} style={{fontSize:'14px',color:'blue'}}>
              <td>{filter.name}</td>
              <td>{filter.role}</td>
            </tr>
          ))}
       </tbody>
       </table>

      {/* <ul style={{color:"blue"}}>
        {sfilter.length > 0 ? 
         (sfilter.map((filter) => (
            <li key={filter.id}>
              <p>{filter.name}</p>
              <p>{filter.role}</p>
            </li>
          ))
        ) : (
          <p style={{color:"red"}}>User not found</p>
        )}
      </ul> */}
    </div>
  );
}

export default Sdetails;




// import  { useState } from 'react'

//  function Sdetails() {
   
//   const fdetails =[
//     {name:"ram",age:21,field:"student"},
//     {name:"priya",age:20,field:"student"},
//     {name:"muthu",age:21,field:"housewife"},
//     {name:"naveen",age:25,field:"farmer"},
//   ];

//   const[search,setSearch]=useState("");
//   const[select,setSelect]=useState("All");
//    const[sortasc,setSortAsc]=useState(true);

//    const detailsfilter = 
//    fdetails.filter((fdetail)=>{
//     const searchmatch = fdetail.name.toLowerCase().includes(search.toLowerCase());
//     const selectmatch = select === "All"|| fdetail.field.toLowerCase()=== select.toLowerCase();
//     // return searchmatch && selectmatch;
//    })
//    .sort((a,b)=>{
//     if(sortasc){
//       return a.name.localeCompare(b.name);
//     }
//     else{
//       return b.name.localeCompare(a.name);
//     }
//   //  })
//   return (
//     <div>
//       <input type='search' placeholder='type your name' value={search} onChange={(Event)=>setSearch(Event.target.value)}/>
//       <select value={select} onChange={(Event)=>setSelect(Event.target.value)}>
//         <option value={"All"}>All</option>
//         <option value={"farmer"}>Farmer</option>
//         <option value={"housewife"}>Housewife</option>
//         <option value={"student"}>Students</option>
//       </select>
//       <button  onClick={()=>setSortAsc(!sortasc)}>sort:{sortasc ? "A-Z" : "Z-A"}</button>
//       <ul>
//         {detailsfilter.length > 0 ? 
//         (detailsfilter.map((detailsfilt)=>(
//           <li key={detailsfilt.name}>
//             <p>{detailsfilt.name}</p>
//             <p>{detailsfilt.age}</p>
//             <p>{detailsfilt.field}</p>
//           </li>
//         ))):(
//           <p>data not found</p>
//         )

//         }
//       </ul>
//     </div>
//   )
// }

// export default Sdetails ;















