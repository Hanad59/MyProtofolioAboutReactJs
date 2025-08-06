import img from "../Images/WhatsApp Image 2025-08-05 at 6.00.07 PM.jpeg"
import img1 from "../Images/Calculator.png"
import img2 from "../Images/Menu toggle.png"
import img3 from "../Images/Menu.png"
import img4 from "../Images/Seminars-1.jpg"
import img5 from "../Images/Wednesday-seminar.jpg"
import img6 from "../Images/seminar3.jpg"
import { Link } from "react-router-dom"
function Home() {
    return <div>

        <div className="sm:flex grid-cols-1 justify-between sm:mx-20 mx-6 sm:my-16 ">
             <div>
                  <h1 className="sm:text-4xl text-2xl font-bold text-orange-500 pb-7 sm:pt-26 pt-10">I'm Full Stack Web Developer</h1>
                  <p className="sm:w-170 w-90 sm:text-[20px] sm:pb-0 pb-10">I am a passionate full stack web developer with experience in both front-end and back-end technologies. 
                    I specialize in building responsive, user-friendly websites and dynamic web applications. My skill set includes 
                    HTML, CSS, JavaScript, React, Node.js, and databases like MongoDB and MySQL. I enjoy solving complex problems and turning 
                    ideas into real-world solutions through clean, efficient code. Whether it's designing an engaging UI or developing robust server-side logic, 
                    I take pride in delivering high-quality results that meet user and business needs.</p>
             </div>
             <img className="w-110 h-140 rounded-lg shadow-lg shadow-black" src={img} alt="" />
        </div>

        {/* section2  */}

        <div className="py-10">
              <div className="sm:flex flex sm:gap-0 gap-14  sm:justify-between sm:mx-20 mx-6 my-10">
                   <h1 className="sm:text-3xl font-bold pt-3">My Projects</h1>
                   <Link to="Projects"><button className="sm:text-2xl text-center bg-blue-600 px-8 py-4 rounded-3xl text-white">View My Projects</button></Link>
              </div>

              <div className="sm:flex gap-20 sm:mx-20 mx-6">
                    <div>
                        <img className="w-90 h-110 rounded-3xl " src={img1} alt="" />
                        <p className="sm:w-90 pt-5 sm:pb-0 pb-10">I built a simple yet fully functional calculator using HTML, Tailwind CSS, and JavaScript. The interface was styled with Tailwind for a clean, responsive design, while JavaScript handled all the core logic for performing basic arithmetic operations like addition, subtraction, multiplication, and division. It’s a lightweight project that demonstrates my front-end skills and ability to create interactive web tools.</p>
                    </div>

                    <div>
                        <img className="w-90 h-110 rounded-3xl" src={img2} alt="" />
                        <p className="sm:w-90 pt-5 sm:pb-0 pb-10">I created a responsive navigation menu using HTML, Tailwind CSS, and JavaScript. The menu adapts seamlessly across devices, with a mobile-friendly toggle feature for smaller screens. Tailwind helped streamline the styling with utility classes, while JavaScript added interactivity, such as opening and closing the menu. It’s a clean and user-friendly component that enhances the overall navigation experience on any website.</p>
                    </div>

                    <div>
                        <img className="w-100 h-110 rounded-3xl" src={img3} alt="" />
                        <p className="sm:w-90 pt-5 sm:pb-0 pb-10">I designed a clean and responsive food menu using HTML and Tailwind CSS. The layout showcases different food items with images, names, prices, and descriptions, all styled using Tailwind’s utility classes for a modern and organized look. The menu is fully responsive, making it easy to view on both desktop and mobile devices. It's a great example of combining simple structure with elegant design to create an engaging user experience for restaurant or café websites.</p>
                    </div>

              </div>

        </div>


        {/* Section3  */}

        <div>
               <div className="flex justify-between sm:mx-20 mx-6 ">
                    <h1 className="sm:text-3xl font-bold pt-4">Seminar</h1>
                    <Link to="Seminars"><button className="sm:text-2xl text-center bg-blue-600 px-8 py-4 rounded-3xl text-white">View Seminars</button></Link>
               </div>

               <div className="sm:flex gap-20 sm:mx-20 my-12">
                    <div className="sm:mx-0 mx-6">
                        <img className="sm:w-100 w-90 h-70 rounded-2xl"  src={img4} alt="" />
                        <p className="pt-6 sm:w-100 w-90 sm:pb-0 pb-10">I attended a seminar focused on modern web development trends, where industry experts shared insights on JavaScript frameworks, responsive design, and performance optimization. It was a valuable session that deepened my understanding of full stack development and introduced me to new tools and best practices.</p>
                    </div>

                    <div className="sm:mx-0 mx-6">
                        <img className="sm:w-100 w-90 h-70 rounded-2xl" src={img5} alt="" />
                        <p className="pt-6 sm:w-100 w-90 sm:pb-0 pb-10">This seminar covered essential topics in cybersecurity, including data protection, secure coding practices, and common online threats. The session emphasized the importance of securing user data and building safe applications. It helped me better understand how to apply security measures in my own web projects.</p>
                    </div>

                    <div className="sm:mx-0 mx-6">
                        <img className="sm:w-100 w-90 h-70 rounded-2xl" src={img6} alt="" />
                        <p className="pt-6 sm:w-100 w-90 sm:pb-0 pb-10">In this seminar, I explored the principles of user interface and user experience design. It included practical tips on layout, color theory, typography, and creating intuitive user journeys. The knowledge gained from this session has improved the way I approach front-end development with a stronger focus on user-centered design.</p>
                    </div>
               </div>
        </div>


        {/* section4  */}


        <div>

              <div className="flex justify-between sm:mx-20 mx-6 ">
                 <h1 className="sm:text-3xl font-bold pt-4">Comments of My Clients</h1>
                 <button className="sm:text-2xl text-center bg-blue-600 sm:px-8 px-6 py-4 rounded-3xl text-white">View Seminars</button>
              </div>

              <div className="sm:grid grid-cols-2 sm:mx-20 my-10">
                    <div className="flex bg-gray-200 sm:w-150 px-10 py-4 mb-5 rounded-2xl">
                        <img className="sm:w-40 w-20 sm:h-40 h-20 rounded-full" src={img6} alt="" />
                        <div className="sm:mt-10 mt-3 ml-6">
                             <h1 className="sm:text-2xl font-semibold pb-3">Hassan Sheikh Mohamud</h1>
                             <p className="sm:text-2xl">Paresent of Somalia</p>
                        </div>
                    </div>

                     <div className="flex bg-gray-200 sm:w-150 px-10 py-4 mb-5 rounded-2xl">
                        <img className="sm:w-40 w-20 sm:h-40 h-20 rounded-full" src={img3} alt="" />
                        <div className="sm:mt-10 mt-3 ml-6">
                             <h1 className="sm:text-2xl font-semibold pb-3">Hassan Sheikh Mohamud</h1>
                             <p className="sm:text-2xl">Paresent of Somalia</p>
                        </div>
                    </div>

                     <div className="flex bg-gray-200 sm:w-150 px-10 py-4 rounded-2xl sm:mb-0 mb-5">
                        <img className="sm:w-40 w-20 sm:h-40 h-20 rounded-full" src={img4} alt="" />
                        <div className="sm:mt-10 mt-3 ml-6">
                             <h1 className="sm:text-2xl font-semibold pb-3">Mohamed Abdullahi farmajo</h1>
                             <p className="sm:text-2xl">Paresent of Somalia</p>
                        </div>
                    </div>

                     <div className="flex bg-gray-200 sm:w-150 px-10 py-4 rounded-2xl">
                        <img className="sm:w-40 w-20 sm:h-40 h-20 rounded-full" src={img5} alt="" />
                        <div className="sm:mt-10 mt-3 ml-6">
                             <h1 className="sm:text-2xl font-semibold pb-3">Hassan Ali Kheire</h1>
                             <p className="sm:text-2xl">Paresent of Somalia</p>
                        </div>
                    </div>
                    
              </div>
        </div>


    </div>
}

export default Home