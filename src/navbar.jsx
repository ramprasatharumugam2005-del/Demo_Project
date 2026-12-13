import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
        <nav className='navbar'> 
            <h2 className='font-sans text-cyan-400 text-2xl'>Demo</h2>
            <div className='flex gap-6'>
                <Link to="/homepage">Home</Link>
                <Link to="/registerpage">Register</Link>
                <Link to="/createpage">CRUD</Link>
                <Link to="/productpage">Product</Link>
                <Link to="/loginpage">Login</Link>
                <Link to="/practicepage">Practice</Link>
                <Link to="/sdetailspage">Sdetails</Link>
            </div>
    </nav>
    <hr/>
    </>
  );
}
export default Navbar;