

function Reusablecomp({tittle,price,instock,buy}) {
  return (
    <div style={{padding:"10px 20px",border:"1px solid black",backgroundColor:"lightgray",borderRadius:"10px"}}>
        <h2>{tittle}</h2>
        <h3>Price:${price}</h3>
        <p>Status:{instock? "avalabile":"out of stock"}</p>
        <button onClick={buy} disabled={!instock}>{instock? "Buy":"unavailable"}</button>
    </div>
  )
}
export default Reusablecomp