import { Link } from "react-router-dom"
import myp2 from "../images/Calculator.png"
import myp4 from "../images/Menu.png"
import myp3 from "../images/Menu toggle.png"
import myp5 from "../images/Calculator.png"
import myp6 from "../images/Menu.png"
import my7 from "../images/Menu toggle.png"

function Projects(){
    return  <div className=" w-full sm:h-[1400px] h-[3400px] relative ">


    <div className="text-center text-white absolute sm:top-22 top-10 sm:left-48 mx-4">
                <h1 className="text-5xl font-bold text-black">My Projects</h1>
    
                <div className="sm:grid sm:grid-cols-3 justify-center sm:gap-10 mt-10">
                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg sm:mb-0 mb-10">
                        <img className=" w-[360px] h-[250px]" src={myp2} alt="" />
                        <h1 className="text-3xl font-extralight pt-10 ">Sale items Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
                    </div>

                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg sm:mb-0 mb-10">
                        <img className=" w-[360px] h-[250px]" src={myp4} alt="" />
                        <h1 className="text-3xl font-extralight pt-10">Calculator Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
    
                    </div>

                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg sm:mb-0 mb-10">
                        <img className=" w-[360px] h-[250px]" src={myp3} alt="" />
                        <h1 className="text-3xl font-extralight pt-10">Digital watch Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
    
                    </div>

                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg sm:mb-0 mb-10">
                        <img className=" w-[360px] h-[300px]" src={myp5} alt="" />
                        <h1 className="text-3xl font-extralight pt-10">Digital watch Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
    
                    </div>

                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg sm:mb-0 mb-10">
                        <img className=" w-[360px] h-[300px]" src={myp6} alt="" />
                        <h1 className="text-3xl font-extralight pt-10">Digital watch Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
    
                    </div>
                    
                    <div className="bg-gray-900 border-2 border-white w-[360px] h-[500px] shadow-lg shadow-gray-300 rounded-lg ">
                        <img className=" w-[360px] h-[300px]" src={my7} alt="" />
                        <h1 className="text-3xl font-extralight pt-10">Digital watch Project</h1>
                        <p className="text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>
    
                    </div>
                </div>
    
    
            </div>
                </div>
}
export default Projects