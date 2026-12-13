// ternary opreator

//  function Conditionalrender({islogedin}) {
//     islogedin=false
//   return (
//     <div>
//         {islogedin ?(
//             <p>true</p>
//         ):(
//             <p>false</p>
//         )}
      
//     </div>
//   )
// }

// export default  Conditionalrender

// logical and(&&) 

function Conditionalrender({username,verified}) {
    verified=true
  return (
    <div>
        <p>{username}</p>
       {verified &&(
        <span color="red">Verified Account</span>
       )}
      
    </div>
  )
}
export default Conditionalrender


//  if else statement

//  export default function conditionalrender({status}) {
//     let alertcolor;
//     let text;

//     status ="success"

//     if(status==="success"){
//             alertcolor="green";
//             text ="active";
//         }
//     else if(status==="pending"){
//         alertcolor="yellow";
//         text="loading";
//     }
//     else{
//         alertcolor="red";
//         text="error";
//     }

//    return (
//      <div>
//     <span style={{ backgroundColor: alertcolor, color: "white", padding: "4px 8px",borderRadius:"15px" }}>{text}</span>
//      </div>
//    )
//  }
 
