import img from "../Images/WhatsApp Image 2025-08-05 at 6.00.07 PM.jpeg"
import img1 from "../Images/WhatsApp Image 2025-08-05 at 6.00.08 PM.jpeg"

function About() {
  return <>

     <div className="sm:flex grid-cols-1 justify-between sm:mx-20 mx-6 sm:my-16">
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



    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-lg max-w-2xl w-full p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About Me</h1>
        <p className="text-gray-700 text-lg mb-3">
          Hi, I'm a passionate <span className="font-semibold">Full Stack Web Developer</span> with a strong background in building responsive and dynamic web applications.
        </p>
        <p className="text-gray-700 text-lg mb-3">
          I work with technologies like <span className="font-semibold">ReactJS</span>, <span className="font-semibold">Node.js</span>, <span className="font-semibold">Tailwind CSS</span>, and modern JavaScript frameworks to create user-friendly and efficient websites.
        </p>
        <p className="text-gray-700 text-lg">
          I'm always eager to learn new tools and improve my coding skills to build better, faster, and more secure applications.
        </p>
      </div>
    </div>

     <div className="py-10">
                
                  <div className="sm:flex justify-between sm:mx-20 mx-6">
                        <div>
                            <img className="w-120 h-150 rounded-3xl " src={img} alt="" />
                            <p className="w-90 pt-5 sm:pb-0 pb-6">I built a simple yet fully functional calculator using HTML, Tailwind CSS, and JavaScript. The interface was styled with Tailwind for a clean, responsive design, while JavaScript handled all the core logic for performing basic arithmetic operations like addition, subtraction, multiplication, and division. It’s a lightweight project that demonstrates my front-end skills and ability to create interactive web tools.</p>
                        </div>
    
                        <div>
                            <img className="w-120 h-150 rounded-3xl" src={img1} alt="" />
                            <p className="w-90 pt-5">I created a responsive navigation menu using HTML, Tailwind CSS, and JavaScript. The menu adapts seamlessly across devices, with a mobile-friendly toggle feature for smaller screens. Tailwind helped streamline the styling with utility classes, while JavaScript added interactivity, such as opening and closing the menu. It’s a clean and user-friendly component that enhances the overall navigation experience on any website.</p>
                        </div>
    
                  </div>
    
     </div>

  </>
}

export default About;
