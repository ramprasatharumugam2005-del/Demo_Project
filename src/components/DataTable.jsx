

 function DataTable(columns,rows,emptyMessage="No Data Found") {
  return (
    <div>
        <table>
            <thead>
                <tr>
                    {columns.map((column)=>{
                        <th key={column.key}>
                            column.label
                        </th>
                    })}                    
                </tr>
            </thead>
            <tbody>
                {rows.length === 0 ?(
                <tr>
                    <td colSpan={rows.length}>{emptyMessage}</td>
                </tr>

                ):(
                    rows.map((row)=>(
                        <tr key={row.key}>
                            {columns.map((col)=>(
                                <td key={col.key}>
                                    {col.render ? col.render(row): row[col.key]}
                                </td>
                            ))}
                            
                        </tr>
                    ))
                )}
               
            </tbody>
        </table>
      
    </div>
  )
}
export default DataTable


























// function DataTable({columns,rows,emptyMessage="No Data Found"}) {
//   return (
//     <div>
//         <table>
//             <thead>
//                <tr>
//                 {columns.map((col)=>(
//                     <th key={col.key}>
//                         {col.label}
//                     </th>
//                 ))}
//                </tr>
//             </thead>
//             <tbody>
//                 {rows.length === 0 ?(
//                 <tr>
//                     <td colSpan={columns.length}>{emptyMessage}</td>
//                 </tr>

//                 ):(
//                     rows.map((row)=>(
//                         <tr key={row.key}>
//                             {columns.map((col)=>(
//                                 <td key={col.key}>
//                                     {col.render ? col.render(row): row[col.key]}
//                                 </td>

//                             ))}

//                         </tr>
//                     ))
                  
//                 )}
               
//             </tbody>
//         </table>
      
//     </div>
//   )
// }
// export default DataTable