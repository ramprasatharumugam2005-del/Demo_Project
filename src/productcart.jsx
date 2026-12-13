

import Reusablecomp from "./reusablecomp"

function Productcart() {
  const handlebuylap = () => {alert("Sucessfully Added to Cart")}
  const handlebuyphone = () => {alert("Sucessfully Added to Cart")}


  return (
    <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)", gap: "20px", padding: "20px"}}>

      

      <Reusablecomp
        tittle="Phone"
        price={500}
        instock={false}
        buy={handlebuyphone}
      />

      <Reusablecomp
        tittle="iPhone"
        price={2200}
        instock={true}
        buy={()=>alert("iPhone purchased")}
      />

        <Reusablecomp
        tittle="TV"
        price={200}
        instock={true}
        buy={()=>alert("TV purchased")}
      />
       <Reusablecomp
        tittle="Bike"
        price={2200}
        instock={true}
        buy={()=>alert("Bike purchased")}
      />
       <Reusablecomp
        tittle="Car"
        price={4500}
        instock={true}
        buy={()=>alert("Car purchased")}
      />

       <Reusablecomp
        tittle="Bag"
        price={100}
        instock={true}
        buy={()=>alert("Bag purchased")}
      />

       <Reusablecomp
        tittle="Shoes"
        price={900}
        instock={true}
        buy={()=>alert("Shoes purchased")}
      />


      <Reusablecomp
        tittle="Dell Lap"
        price={1000}
        instock={true}
        buy={handlebuylap}
      />

      <Reusablecomp
        tittle="Phone"
        price={500}
        instock={false}
        buy={handlebuyphone}
      />

      <Reusablecomp
        tittle="iPhone"
        price={2200}
        instock={true}
        buy={()=>alert("iPhone purchased")}
      />

        <Reusablecomp
        tittle="TV"
        price={200}
        instock={true}
        buy={()=>alert("TV purchased")}
      />
       <Reusablecomp
        tittle="Bike"
        price={2200}
        instock={true}
        buy={()=>alert("Bike purchased")}
      />
       <Reusablecomp
        tittle="Car"
        price={4500}
        instock={true}
        buy={()=>alert("Car purchased")}
      />

       <Reusablecomp
        tittle="Bag"
        price={100}
        instock={true}
        buy={()=>alert("Bag purchased")}
      />

       <Reusablecomp
        tittle="Shoes"
        price={900}
        instock={true}
        buy={()=>alert("Shoes purchased")}
      />
    </div>
  )
}

export default Productcart


















// function Productcart() {
//   const handlebuylap = () => alert("Dell Laptop purchased!");
//   const handlebuyphone = () => alert("Phone purchased!");

//   // 1. Store your product data in an array of objects
//   const products = [
//     { id: 1, title: "dellLap", price: 1000, inStock: true, action: handlebuylap },
//     { id: 2, title: "Phone", price: 500, inStock: false, action: handlebuyphone },
//     { id: 3, title: "iPhone", price: 2200, inStock: true, action: () => alert("iPhone purchased!") }
//   ];

//   return (
//     <div style={{ padding: "20px" }}>
//       <h3>Product Inventory Table</h3>
      
//       <table style={{ border: "1px solid black", borderCollapse: "collapse", width: "100%" }}>
//         <thead>
//           <tr style={{ backgroundColor: "#f2f2f2" }}>
//             <th style={{ border: "1px solid black", padding: "10px" }}>Product Name</th>
//             <th style={{ border: "1px solid black", padding: "10px" }}>Price</th>
//             <th style={{ border: "1px solid black", padding: "10px" }}>Status</th>
//             <th style={{ border: "1px solid black", padding: "10px" }}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {/* 2. Map through the array to create table rows dynamically */}
//           {products.map((prod) => (
//             <tr key={prod.id}>
//               <td style={{ border: "1px solid black", padding: "10px" }}>{prod.title}</td>
//               <td style={{ border: "1px solid black", padding: "10px" }}>${prod.price}</td>
//               <td style={{ border: "1px solid black", padding: "10px" }}>
//                 {prod.inStock ? (
//                   <span style={{ color: "green", fontWeight: "bold" }}>Available</span>
//                 ) : (
//                   <span style={{ color: "red", fontStyle: "italic" }}>Out of Stock</span>
//                 )}
//               </td>
//               <td style={{ border: "1px solid black", padding: "10px", textAlign: "center" }}>
//                 {/* 3. Replicate the buy button logic inside the table cell */}
//                 <button 
//                   onClick={prod.action} 
//                   disabled={!prod.inStock}
//                   style={{
//                     padding: "6px 12px",
//                     cursor: prod.inStock ? "pointer" : "not-allowed",
//                     backgroundColor: prod.inStock ? "#007bff" : "#ccc",
//                     color: "white",
//                     border: "none",
//                     borderRadius: "3px"
//                   }}
//                 >
//                   {prod.inStock ? "Buy Now" : "Unavailable"}
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Productcart;