import { useState } from "react"
import { Link } from "react-router-dom"

function Header() {
    const [show, setshow] = useState(false)

    const open = () => {
        setshow(true)
    }

    const close = () => {
        setshow(false)
    }

    return <div className="bg-gray-800 px-12 py-3">

        <div className="flex justify-between text-white">
            <h1 className="text-3xl font-semibold">M_HANAD</h1>
            <div className="sm:hidden">
            <i style={{display:show === true? "none" : "block"}} onClick={open}  className="fa-solid fa-bars mt-2 text-3xl cursor-pointer "></i>
            <i style={{display: show === true? "block" : "none"}} onClick={close}  className="fa-solid fa-xmark mt-2 cursor-pointer text-3xl "></i>
            </div>
    
           {/* Desktop Screen  */}
            <ul className="hidden sm:flex gap-10 text-2xl font-semibold">
                    <Link to="/"><li>Home</li></Link>
                    <Link to="/About"><li>About Me</li></Link>
                    <Link to="/Contact"><li>Contact Me</li></Link>
           </ul>

            {/* Mobile Screen  */}
             <ul style={{ display: show === true ? "block" : "none" }} className="sm:flex flex-col text-center items-center gap-4 text-2xl font-semibold bg-gray-800 absolute top-16 left-0 w-full py-4 ">
                    <Link to="/"><li>Home</li></Link>
                    <Link to="/About"><li>About Me</li></Link>
                    <Link to="/Contact"><li>Contact Me</li></Link>
            </ul>

        </div>


        

    </div>

    
}

export default Header

