 import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const contactRegex = /^[0-9]{10}$/;

  const handlesumbit = (event) => {
    event.preventDefault();

    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } 
    else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    }
     else if (!passwordRegex.test(password)) {
      newErrors.password = "Password must be 8+ chars with uppercase, lowercase, number, and special character.";
    }

    if (!contact.trim()) {
      newErrors.contact = "Contact number is required.";
    } 
    else if (!contactRegex.test(contact)) {
      newErrors.contact = "Contact number must be exactly 10 digits.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form Submitted Successfully!");
      console.log("Email:", email);
      console.log("Password:", password);
      console.log("Contact:", contact);
      alert("Login successfully");
    }
  };

  return (
    <div className="logform">
      <form onSubmit={handlesumbit}>
        <h3>LOGIN FORM</h3>

        <input type="email" placeholder="Enter a Email" className="fbox" value={email} onChange={(event) =>
           setEmail(event.target.value)}/>

        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
           <br /><br />

        <input type="password" placeholder="Enter a Password" className="fbox" value={password} 
    onChange={(event) => setPassword(event.target.value)}/>

        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}<br /><br />

        <input type="tel" placeholder="9999999999" className="fbox" maxLength={10} value={contact}onChange={(event) => setContact(event.target.value)}/>

        {errors.contact && <p style={{color:"red",fontSize:"12px"}}> {errors.contact}</p>}<br/><br/>
        

        <button className="btnlog" type="submit">Login</button>
        
      </form>


    </div>
  );
}

export default Login;

