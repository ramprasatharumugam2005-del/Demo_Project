import useFetch from "./useFetch"

 function Emplist() {

    const{data,load,error}=useFetch(
        "https://jsonplaceholder.typicode.com/users"
    )

    if (load) return <p>Loadinggg...</p>
    if(error) return <p>{error}</p>

  return (
    <div>
        <table style={{borderCollapse:'collapse',width:"100%"}}>
            <thead style={{border:"1px solid black",padding:"8px", backgroundColor:"lightgrey"}}>
                <tr style={{textAlign:"center"}}>
                    <td>Name</td>
                    <td>Email</td>
                </tr>
                </thead>
                <tbody style={{border:"1px solid black",padding:"8px"}}>
                    {data?.length===0 ?(
                        <tr>
                        <td colSpan={2} style={{textAlign:"center",color:"red",padding:"10px"}}>
                            No employees data found
                        </td>
                    </tr>

                    ):(
                     data?.map((emp) => (
                    <tr key={emp.id}>
                        <td style={{border:"1px solid black",padding:"8px"}}>{emp.name}</td>
                        <td style={{border:"1px solid black",padding:"8px"}}>{emp.email}</td>
                    </tr>

                    ))
                    )}
                    
                   
                   
                </tbody>

        </table>
      
    </div>
  )
}
export default  Emplist