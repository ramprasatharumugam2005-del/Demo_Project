

 function Parent() {
  return (
    <div>
      <p>paret&child</p>
    </div>
  )
}
export default Parent

// import { lazy, Suspense } from 'react';

// const Employeelist = lazy(() => import('./Employeelist'));

// function Lazy() {
//   return (
//     <Suspense fallback={<p>Loading page...</p>}>
//       <Employeelist />
//     </Suspense>
//   );
// }

// export default Lazy;

//  function Parent() {
//   return (
//     <div>
//       <p>Parent child</p>
//     </div>
//   )
// }
// export default Parent



// import { useState } from "react";


// export default function Parent() {
//   const [sharedText, setSharedText] = useState("");

//   return (
//     <div>
//       {/* Child 1 updates the state */}
//       <InputBox value={sharedText} onChange={setSharedText} />
      
//       {/* Child 2 reads the state */}
//       <DisplayBox value={sharedText} />
//     </div>
//   );
// }
