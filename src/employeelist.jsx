import UseFetch from "./useFetch"


function Employeelist() {
  const{data,load,error}=UseFetch(
    "https://jsonplaceholder.typicode.com/users"
  )

  if(load)return<p>Loading...</p>
  if(error)return <p style={{color:"red"}}>{error}</p>
  return (
    <div>
      <table style={{border:"1px solid black", borderCollapse:"collapse",width:"100%"}}>
        <thead>
          <tr>
            <td>Name</td>
             <td>Email</td>
              <td>Company</td>
               <td>Address</td>
          </tr>
        </thead>
        <tbody>
          {data?.map((emp)=>(
            <tr key={emp.id}>
            <td style={{border:"1px solid",padding:"8px"}}>{emp.name}</td>
            <td style={{border:"1px solid",padding:"8px"}}>{emp.email}</td>
            <td style={{border:"1px solid",padding:"8px"}}>{emp.company?.name}</td>
            <td style={{border:"1px solid",padding:"8px"}}>{emp.address?.street}</td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default Employeelist