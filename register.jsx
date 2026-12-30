import { useState,useRef } from "react"

const initial_form = {
    fname: "",
    mname: "",
    lname: "",
    gender: "",
    dob: "",
    contactno: "",
    nationality: "",
    religion: "",
    sphoto: "",
    Pid: ""
}

const regexcontactno = /^[6-9]\d{9}$/

function Register() {
    const [form, setForm] = useState(initial_form)
    const [photoFile, setphotoFile] = useState(null)
    const [errors, setErrors] = useState("")
    const [submitted, setSubmitted] = useState(null)
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handlefileChange = (e) => {
        setphotoFile(e.target.files?.[0] || null)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setErrors("")

        if (!form.fname.trim() || !form.lname.trim() || !form.gender.trim() ||
         !form.dob.trim() || !form.nationality.trim() || !form.contactno.trim()) {
            setErrors("Fill out all reqiured fields")
            return;
        }

        if (!regexcontactno.test(form.contactno.trim())) {
            setErrors("Enter a valid 10-digit number")
            return;
        }

        setSubmitted({
            ...form,
            sphoto: photoFile ? photoFile.name : null,
        })

        alert("Successfully Submitted")
        setForm(initial_form)
        if(fileInputRef.current){
            fileInputRef.current.value = "";
        }
    }

    return (
        <div>
            <h1 style={{ padding: "10px 20px" }}>New Registration</h1><hr />
            <div style={{ padding: "15px 25px" }}>
                <form style={{ display: "flex", flexDirection: "column", width: "420px", maxWidth: "100%" }} onSubmit={handleSubmit} >
                    <h4 style={{ textAlign: "center" }}>---Student Basic Information---</h4>
                    {/* <label>Admission_No<span style={{ color: "red" }}> * </span>: </label>
                    <input type="text" value={form} name="id" /><br /><br /> */}
                    
                    <label htmlFor="fname">First_Name<span style={{ color: "red" }}> * </span>: </label><br />
                    <input type="text" value={form.fname} name="fname" required onChange={handleChange} /><br />

                    <label htmlFor="mname">Middle_Name : </label><br />
                    <input type="text" value={form.mname} name="mname" onChange={handleChange} /><br />

                    <label htmlFor="lname">Last_Name<span style={{ color: "red" }}> * </span>: </label><br />
                    <input type="text" value={form.lname} name="lname" required onChange={handleChange} /><br />

                    <label htmlFor="gender">Gender<span style={{ color: "red" }}> * </span>: </label><br />
                    <select name="gender" value={form.gender} required onChange={handleChange}>
                        <option value="" disabled>Select</option>
                        <option value="Male">Male</option>
                        <option value="female">Female</option>
                        <option value="Others">Others</option>
                    </select><br />

                    <label htmlFor="dob">DOB<span style={{ color: "red" }}> * </span>: </label><br />
                    <input type='date' name="dob" value={form.dob} required onChange={handleChange} /><br />

                    <label htmlFor="contactno">ContactNo<span style={{ color: "red" }}> * </span>: </label><br />
                    <input type='tel' name="contactno" inputMode="numeric" maxLength={10} value={form.contactno} required onChange={handleChange} />
                    {errors && <p style={{ color: "red" }}>{errors}</p>}<br/>

                    <label htmlFor="nationality">Nationality<span style={{ color: "red" }}> * </span>: </label><br />
                    <input type="text" value={form.nationality} name="nationality" list="nationality-options"
                        placeholder="Enter a Country Name"
                        required onChange={handleChange} />

                    <datalist id="nationality-options">
                        <option disabled >Select Nationality</option>
                        <option value="IN">Indian</option>
                        <option value="US">American</option>
                        <option value="GB">British</option>
                        <option value="CA">Canadian</option>
                        <option value="AU">Australian</option>
                        <option value="OTHER">Other</option>
                    </datalist><br />

                    <label htmlFor="religion">Religion : </label><br />
                    <select name="religion" value={form.religion} onChange={handleChange}>
                        <option value="" disabled>Select Religion</option>
                        <option value="Hindu">Hindu</option>
                        <option value="Christian">Christian</option>
                        <option value="Muslim">Muslim</option>
                        <option value="Others">Others</option>
                    </select><br /><br />

                    <label htmlFor="sphoto">Student Photo : </label><br />
                    <input ref={fileInputRef} type='file' name="sphoto" accept="image/*" onChange={handlefileChange} /><br />

                    <label htmlFor="Pid">Previous Student ID : </label><br />
                    <input type="text" value={form.Pid} name="Pid" onChange={handleChange} /><br /><br />

                    

                    <button type="submit" style={{ borderRadius: "10px" }}>Submit</button>
                </form>
                {submitted && (
                    <pre style={{ marginTop: "16px" }}>{JSON.stringify(submitted, null, 2)}</pre>
                )}
            </div>
        </div>
    )
}
export default Register







// import { useState } from "react"

// function Register() {
//     const demoStudents = [
//         // { SId:"1",name: "Ram", dept: "cse", gender: "male", contact: "9890334214" }
//     ]

//     const emptyForm = {
//         name: "",
//         dept: "",
//         gender: "",
//         contact: "",
//     };

//     const [Students, setstudents] = useState(demoStudents)
//     const [form, setform] = useState(emptyForm)
//     return (
//         <div style={{ padding: "10px 20px" }}>
//             <h1>New Registration</h1>
//             <div style={{ padding: "10px 20px" }}>
//                 <form style={{ display: "flex", gap: "10px", flexDirection: "column", width: "25vh" }} >
//                     <label>Name:</label>
//                     <input type="text" name="name" value={form.name} /><br />
//                     <label>Dept:</label>
//                     <input type="text" name="dept" value={form.dept} /><br />
//                     <label>Gender:</label>
//                     <select name="gender" value={form.gender}>
//                         <option value="" disabled>Select</option>
//                         <option value="male">Male</option>
//                         <option value="female">Female</option>
//                     </select><br />
//                     <label>Contact:</label>
//                     <input type='tel'  name="contact" value={form.contact} /><br /><br />
//                     <button style={{ padding: "3px", borderRadius: "5px", width: "25vh", backgroundColor: 'AppWorkspace' }}>Submit</button>
//                 </form>

//             </div><br /><hr />
//             <table style={{ border: "1px solid black", borderCollapse: "collapse" }}>
//                 <thead>
//                     <tr>
//                         <td style={{ border: "1px solid black" }}>SId</td>
//                         <td style={{ border: "1px solid black" }}>Name</td>
//                         <td style={{ border: "1px solid black" }}>Department</td>
//                         <td style={{ border: "1px solid black" }}>Gender</td>
//                         <td style={{ border: "1px solid black" }}>Contact</td>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {Students.length === 0 ? (
//                         <tr>
//                             <td>No Data Found</td>
//                         </tr>
//                     ) : (
//                         Students.map((student) => (
//                             <tr key={student.id}>
//                                 <td style={{ border: "1px solid black" }}>{student.id}</td>
//                                 <td style={{ border: "1px solid black" }}>{student.name}</td>
//                                 <td style={{ border: "1px solid black" }}>{student.dept}</td>
//                                 <td style={{ border: "1px solid black" }}>{student.gender}</td>
//                                 <td style={{ border: "1px solid black" }}>{student.contact}</td>
//                             </tr>
//                         ))
//                     )
//                     }
//                 </tbody>
//             </table>
//         </div>
//     )
// }
// export default Register