import Reusablebtn from "./reusablebtn"


 function Btn() {
    const handlesubmit = ()=>{alert("submited sucessfully")}
     const handledelete = ()=>{alert("delete sucessfully")}
  return (
    <div>
        <Reusablebtn text="Submit" backgroundColor="blue" onclick={handlesubmit}/>
        <Reusablebtn text="Delete" backgroundColor="red" onclick={handledelete}/>
      
    </div>
  )
}
export default Btn