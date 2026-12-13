

 function Reusablebtn({text,backgroundColor,onclick}) {
  return (
    <div>
        <button
        style={{backgroundColor:backgroundColor,padding:"10px 20px",borderRadius:"5px"}}onClick={(onclick)}>{text}</button>
      
    </div>
  )
}
export default Reusablebtn