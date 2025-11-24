import { Link } from "react-router-dom"

export const NavBar = ()=>{
return(
    <>
    <div className="navbar bg-linear-to-r from-purple-600 to-pink-600 p-4 shadow-lg">
        <div className="logo text-white text-xl font-bold">
         LOGO
        </div>
        <div className="linkstyle flex gap-6">
         <Link className="linklist text-white hover:text-yellow-200 transition-colors duration-300 font-medium" to="/">
            StateProcess
          </Link>
          <Link className="linklist text-white hover:text-yellow-200 transition-colors duration-300 font-medium" to="/State">
            State
          </Link>
          <Link className="linklist text-white hover:text-yellow-200 transition-colors duration-300 font-medium" to="/Fibanocci">
            Fibanocci
          </Link>
        </div>
    </div>
    </>
)
}
export default NavBar;