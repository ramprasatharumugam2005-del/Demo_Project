// import { useState } from "react"
// import { useEffect } from "react"

// const API_URL = "http://localhost:5000/api/students"
// function StudentPagination() {

//   const [students, setStudents] = useState([])
//   const [search, setsearch] = useState("")
//   const [page, setPage] = useState(1)
//   const [totalpages, setTotalpages] = useState(1)
//   const limit = 5;

//   useEffect(() => {
//     const loadStudents = async () => {
//       try {
//         const params = new URLSearchParams({
//           page: String(page),
//           limit: String(limit),
//           search: search.trim(),
//         })

//         const res = await fetch(`${API_URL}?${params}`);
//         const data = await res.json().catch(() => ({}))

//         if (!res.ok) {
//           throw new Error(data.error || "Failed to load Students")
//         }

//         setStudents(data.students || []);
//         setTotalpages(data.totalPages || 1);

//       } catch (err) {
//         console.error("loading students", err)
//       }

//     }
//     loadStudents()
//   }, [page, search])

//   return (
//     <div>
//       <input type='search' value={search} name="search" placeholder="Search by name,email,or dept..."
//         onChange={(e) => { setPage(1); setsearch(e.target.value) }} /><br /><br />
//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Department</th>
//             <th>Year</th>
//             <th>Email</th>
//             <th>Contact</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.length === 0 ? (
//             <tr>
//               <td colSpan={6}>Students Not Found</td>
//             </tr>
//           ) : (
//             students.map((s) => (
//               <tr key={s.sid}>
//                 <td>{s.sid}</td>
//                 <td>{s.Sname}</td>
//                 <td>{s.Department}</td>
//                 <td>{s.Year}</td>
//                 <td>{s.Email}</td>
//                 <td>{s.Contactno}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//       <div style={{ display: "flex", gap: "5px" }}>
//         <button disabled={page <= 1} onClick={() => setPage(page - 1)} >Prev</button>
//         <p>Page {page} of {totalpages}</p>
//         <button disabled={page >= totalpages} onClick={() => setPage(page + 1)}>Next</button>
//       </div>

//     </div>

//   )
// }

// export default StudentPagination

import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/students";

function StudentPagination() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;

  useEffect(() => {
    const loadStudents = async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        search: search.trim(),
      });

      const res = await fetch(`${API_URL}?${params}`);
      const data = await res.json();

      setStudents(data.students || []);
      setTotalPages(data.totalPages || 1);
    };

    loadStudents();
  }, [page, search]);

  return (
    <div style={{padding:"25px 25px"}}>
      <input
        type="text"
        placeholder="Search by name, email, or dept..."
        value={search} style={{borderRadius:"10px",padding:"10px 12px",width:"23vh"}}
        onChange={(e) => {setPage(1); setSearch(e.target.value);}}/>

      <table border="1" cellPadding="8" style={{ marginTop: "12px",borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Email</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={6} style={{color:"red"}} >No matching students</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.sid}>
                <td>{s.sid}</td>
                <td>{s.Sname}</td>
                <td>{s.Department}</td>
                <td>{s.Year}</td>
                <td>{s.Email}</td>
                <td>{s.Contactno}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

       <div style={{ marginTop: "12px", display: "flex", gap: "10px"}}>
         <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
         <span>Page {page} of {totalPages}</span>
         <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
export default StudentPagination;
