import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Create from "./create";
import Navbar from "./navbar";
import Login from "./login";
import Home from "./home";
import Practice from "./practice";
import Register from "./register";
import SDetails from "./sdetails";
import Compjsx from "./componentsjsx";
import CR from "./conditionalrender";
import UseEffect from "./useeffect";
// import UseFetch from "./useFetch";
import Emppage from "./employeelist"
import Parent from "./parent&child"
import Chattask from "./chatTask"
import Reusablecomp from "./reusablecomp";
import Productcart from "./productcart";
import Btn from "./btn"
import DashboardPage from "../src/pages/Dashboardpage"
import EmployeeForm  from "./components/EmployeeForm";

 function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Navigate to ="/homepage" replace/>}/>
      <Route path="homepage" element={<Home/>}/>
      <Route path="createpage" element={<Create/>}/>
      <Route path="loginpage" element={<Login/>}/>
      <Route path="practicepage" element={<Practice/>}/>
      <Route path="registerpage" element={<Register/>}/>
      <Route path="sdetailspage" element={<SDetails/>}/>
      <Route path="compjsxpage" element={<Compjsx/>}/>
      <Route path="conditionalrender" element={<CR/>}/>
      <Route path="useeffect" element={<UseEffect/>}/>
      <Route path="emppage" element={<Emppage/>}/>
      <Route path="parent" element={<Parent/>}/>
      <Route path="Reusablepage" element={<Reusablecomp/>}/>
      <Route path="chattaskpage" element={<Chattask/>}/>
      <Route path="productpage" element={<Productcart/>}/>
      <Route path="Btnpage" element={<Btn/>}/>
      <Route path="Dashboard" element={<DashboardPage/>}/>
      <Route path="Empformpage" element={<EmployeeForm/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;