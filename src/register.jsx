import { useState } from "react";
import "./index.css"
function Register() {

  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    password: "",
    cpassword: "",
    contact: ""
  });

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const contactRegex = /^[0-9]{10}$/;

  const handlechange =(Event)=>{
    const{name,value}=Event.target;
    setFormData({
        ...formData,
        [name]:value
    })
  }

  const handlesubmit = (Event) => {
    Event.preventDefault();


    let newErrors = {};

    // 3. Access values using formData.fieldName
    if (!formData.fname.trim()) {
      newErrors.fname = "name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "enter valid email";
    }

    if (formData.password !== formData.cpassword) {
      newErrors.password = "passwords do not match";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Password must be 8+ chars with uppercase, lowercase, number, and special character.";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "contact number is required";
    } else if (!contactRegex.test(formData.contact)) {
      newErrors.contact = "Enter a valid 10-digit number";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("registration success");

       setFormData({
      ...formData,
      fname:"",
      email:"",
      password:"",
      cpassword:"",
      contact:"",
    })
    }
   
  };

  return (
    <div className="regform">
      <form className="fforms" onSubmit={handlesubmit}>
        <h2>Register Form</h2>
        
        {/* Notice the 'name' attribute matching our state keys */}
        <input type="text" name="fname" className="rbox" placeholder="FullName" value={formData.fname} onChange={handlechange}/><br/><br/>
        {errors.fname && <p style={{color:"red",fontSize:"10px"}}>{errors.fname}</p>}
        
        <input type="email" name="email" className="rbox" placeholder="Email" value={formData.email} onChange={handlechange}/><br/><br/>
        {errors.email && <p style={{color:"red",fontSize:"10px"}}>{errors.email}</p>}

        <input type="password" name="password" className="rbox" placeholder="Password" value={formData.password} onChange={handlechange}/><br/><br/>
        {errors.password && <p style={{color:"red",fontSize:"10px"}}>{errors.password}</p>}

        <input type="password" name="cpassword"className="rbox"  placeholder="Confirm Password"  value={formData.cpassword} onChange={handlechange}/><br/><br/>
        {errors.cpassword && <p style={{color:"red",fontSize:"10px"}}>{errors.cpassword}</p>}

        <input type="tel" name="contact" className="rbox" placeholder="9999999999" maxLength={10} value={formData.contact} onChange={handlechange}/><br/><br/>
        {errors.contact && <p style={{color:"red",fontSize:"10px"}}>{errors.contact}</p>}

        <button className="rbtn" type="submit">Submit</button><br/><br/>
      </form>
    </div>
  );
}

export default Register;




// import { useState } from "react";


// function Register(){
//     const [fname,setfname]=useState("");
//     const [email,setEmail] =useState("");
//     const [password,setPassword] =useState("");
//     const [cpassword,setcPassword] =useState("");
//     const [contact,setContact] = useState("");

//     const [errors,setErrors] =useState({})

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
//     const contactRegex = /^[0-9]{10}$/;

//     const handlesubmit=(Event)=>{
//         Event.preventDefault();
    

//         let newErrors={};

//         if(!fname.trim()){
//             newErrors.fname="name is required";
//         }

//         if(!email.trim()){
//             newErrors.email="email is required";
//         }
//         else if(!emailRegex.test(email)){
//             newErrors.email="enter vaild email";
//         }

//         if(password!==cpassword){
//             newErrors.password="passwords do not match";
//         }
//         else if(!passwordRegex.test(password)){
//             newErrors.password="Password must be 8+ chars with uppercase, lowercase, number, and special character.";
//         }

//         if(!contact.trim()){
//             newErrors.contact="contact number is required";
//         }
//         else if(!contactRegex.test(contact)){
//             newErrors.contact="Enter a valid 10-digit number";
//         }
//         setErrors(newErrors);

//         if(Object.keys(newErrors).length===0){
//             alert("registraion success")
//         }

//     };
//   return (
//     <div className="fdiv">
//         <form className="fforms" onSubmit={handlesubmit}>
//             <h6>Register Form</h6>
//             <input type="text" className="rbox" placeholder="FullName" value={fname} onChange={(Event)=>setfname(Event.target.value)}/><br/>

//             {errors.fname &&<p style={{color:"red"}}>{errors.fname}</p>}

//             <input type="email" className="rbox" placeholder="Email" value={email} onChange={(Event)=>setEmail(Event.target.value)}/><br/>
//             {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
//             <input type="password" className="rbox" placeholder="Password" maxLength={8} value={password} onChange={(Event)=>setPassword(Event.target.value)}/><br/>
//             {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
//             <input type="password" className="rbox" placeholder="Confirm Password" maxLength={8} value={cpassword} onChange={(Event)=>setcPassword(Event.target.value)}/><br/>
//             {errors.cpassword && <p style={{color:"red"}}>{errors.cpassword}</p> }
//             <input type="tel" className="rbox" placeholder="+91 9999999999" maxLength={10} value={contact} onChange={(Event)=>setContact(Event.target.value)}/><br/>
//             {errors.contact && <p style={{color:"red"}}>{errors.contact}</p>}
//             <button className="rbtn" type="submit">Submit</button>
//         </form>
//     </div>
//   )
// }
// export default Register ;

// JavaScript fundamentals
// Variables: let, const
// Data types and operators
// Functions and arrow functions
// Arrays and objects
// Array methods: map(), filter(), find(), reduce()
// Destructuring and spread operator
// ES6 modules: import and export
// Promises, async/await, and error handling
// Fetch API and JSON
// Practice task: Display a list of users and implement search, filtering, and sorting.