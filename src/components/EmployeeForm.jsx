// import { useState } from "react";


//  function EmployeeForm() {
//   const[data,formdata]=useState()


//   const handlechange = (Event)=>{
//     Event.preventDefault();
//   }

//   const handlesubmit = (Event)=>{
//     const data = Event.target;
    
//   }

//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label>Name:</label>
//         <input type="text" value={formdata.name} name="name" placeholder="Enter a name" onChange={handlechange}/>
//         <label>Department:</label>
//         <select name="Department" value={formdata.Department} onChange={handlechange}>
//           <option value="select">Select</option>
//           <option value="Engineering">Engineering</option>
//           <option value="aids">AIDS</option>
//           <option value="cse">CSE</option>
//         </select>
//         <label>Role:</label>
//         <input type="text" name="role" value={formdata.role} placeholder="Enter a Role" onChange={handlechange}/>
//         <label>Salary:</label>
//         <input type='number'name="salary" value={formdata.salary} placeholder="eg.30000" onChange={handlechange}/>
//         <label>Status:</label>
//         <select name="Status" value={formdata.status}>
//           <option value="status">Status</option>
//           <option value="active" >Active</option>
//           <option value="inactive" >inActive</option>
//         </select>
//         <button type="submit">Submit</button>
//       </form>
      
//     </div>
//   )
// }
// export default EmployeeForm





import { useState } from "react";

const empty_value = {
  name: "",
  department: "Select",
  role: "",
  salary: "",
  status: "Active"
};

function EmployeeForm({ initial_value = null, onSubmit=()=>{}}) {
  const [formdata, setformdata] = useState(empty_value);
  const [formerror, setformerror] = useState("");
  // const [load, setload] = useState(false);

  const handlechange = (event) => {
    const { name, value } = event.target;
    setformdata({
      ...formdata,
      [name]: value
    });
  };

  const handlereset = ()=>{
    setformdata(empty_value)
    setformerror("")

  }
  // useEffect(()=>{
  //   setformdata(initial_value ? {...empty_value,...initial_value}:empty_value)
  //   setformerror("")
  // },[initial_value])
    

  const handlesubmit = (event) => {
    event.preventDefault();

    if (!formdata.name.trim() || !formdata.role.trim()) {
      setformerror("Name & Role are Required");
      return;
    }

    const numericsalary = Number(formdata.salary);
    if (numericsalary <= 0 || Number.isNaN(numericsalary)) {
      setformerror("Please enter valid salary and more than 0");
      return;
    }

    setformerror("");
    onSubmit({
      ...formdata,
      name: formdata.name.trim(),
      role: formdata.role.trim(),
      salary: numericsalary
    });

    if (!initial_value) {
      setformdata(empty_value);
    }
  };

 

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <div>
          <label>Name</label>
          <input type="text" name="name" value={formdata.name} onChange={handlechange} />
        </div>
        <div>
          <label>Department</label>
          <select name="department" value={formdata.department} onChange={handlechange}>
            <option value="Select">Select</option>
            <option value="Engineering">Engineering</option>
            <option value="CSBS">CSBS</option>
            <option value="AIDS">AIDS</option>
            <option value="IT">IT</option>
          </select>
        </div>
        <div>
          <label>Role</label>
          <input type="text" name="role" value={formdata.role} onChange={handlechange} />
        </div>
        <div>
          <label>Salary</label>
          <input type="number" name="salary" value={formdata.salary} onChange={handlechange} />
        </div>
        <div>
          <label>Status</label>
          <select name="status" value={formdata.status} onChange={handlechange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        {formerror && <p style={{color:"red"}}>{formerror}</p>}
        <button type="submit">
          {initial_value ? "Update Employee" : "Add Employee"}
        </button>
         {/* {initial_value && handlereset &&( */}
          <button type="reset" onClick={handlereset}>Reset</button>
         {/* )} */}
        
      </form>
    </div>
  );
}

export default EmployeeForm;