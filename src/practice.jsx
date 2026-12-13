import {  Link} from "react-router-dom"
function Practice() {
  return (
    <div>
         <Link to="/compjsxpage">compjsx</Link><br/><br/>
          <Link to="/conditionalrender">Conditional Render(if/else)</Link><br/><br/>
          <Link to="/UseEffect">UseEffect</Link><br/><br/>
          <Link to="/Emppage">Employee(custom hook)</Link><br/><br/>
          <Link to="/parent">Parent&child</Link><br/><br/>
          <Link to="/Reusablepage">Reuseproduct</Link><br/><br/>
          <Link to="/chattaskpage">chatTask</Link><br/><br/>
          <Link to="/Btnpage">Button</Link><br/><br/>
          <Link to="/Dashboard">DashBoard</Link><br/><br/>
          <Link to="/Empformpage">Employeeform</Link><br/><br/>
    </div>
  )
}
export default Practice


// object destructuring
//  function Practice() {
//   const user = {uname:'ram', age:'21' };
//   const { uname, age } = user;

//   console.log("name:",uname);
//   console.log("age:",age);
//   return (
//     <div>

//     </div>
//   )
// }
// export default Practice



// Array destructuring

//  function Practice() {
//   const user = ['ramprasath', '22' ];
//   const [ uname, age ] = user;

//   console.log("name:",uname);
//   console.log("age:",age);
//   return (
//     <div>

//     </div>
//   )
// }
// export default Practice


//spread operator

// function Practice() {

// const user ={uname:"ram", age:21,role:'admin'};
// const updateduser={
//   ...user,age:23
// }

// console.log(updateduser);
//   return (
//     <div>
      
//     </div>
//   )
// }
// export default  Practice ;

  

//spread array

// function Practice() {
//   const data=["ram",21];
// const adddata=[
//   ...data,
//   "radhapuram",
//   "Tvl Dt",
//   "developer"
// ]
// console.log(adddata)

//   return (
//     <div>
      
//     </div>
//   )
// }
// export default Practice


// async/await (resolve,reject)


// let demo = new Promise((resolve, reject) => {
//   const value = true;
//   if(value){
//     setTimeout(resolve,2000,"win")
//     }
//     else{
//       reject("lose")
//   }
// })

// async function  asyncname(){
//   try{
//   console.log("hii")
//   const dvalue= await(demo)
//   console.log(dvalue)
//   console.log("bye")
//   }
//   catch(err){
//     console.log("error is not found :",err)
//   }
  
// }
// asyncname()


// props

// Reusable ProductCard Component

// function ProductCard({ title, price, inStock, onBuy }) {
//   return (
//     <div className="card">
//       <h3>{title}</h3>
//       <p>Price: ${price}</p>
//       <p>Status: {inStock ? "Available" : "Out of Stock"}</p>
//       <button onClick={onBuy} disabled={!inStock}>
//         {inStock ? "Buy Now" : "Unavailable"}
//       </button>
//     </div>
//   );
// }

// export default ProductCard

// // Parent Component: Reusing ProductCard with different props
// function StoreFront() {
//   return (
//     <div className="store-container">
//       <ProductCard title="Wireless Headphones" price={99} inStock={true} onBuy={() => alert("Added Headphones to cart!")}/>
//       <ProductCard title="Mechanical keyboard" price={149} inStock={false} onBuy={() => alert("Added Keyboard to cart!")}  />
//     </div>
//   );
// }
// StoreFront;
// export default ProductCard;


