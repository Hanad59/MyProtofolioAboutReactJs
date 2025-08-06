function Footer() {
    return <div>

        <footer className="bg-gray-900 text-gray-300">
  {/* <!-- Newsletter Section --> */}
  <div className="bg-gray-800 sm:px-40 px-10 py-6 md:flex grid grid-cols-1 md:justify-between items-center">
    <div className="mb-4 md:mb-0">
      <h2 className="text-xl font-semibold">Join our newsletter and get offers</h2>
      <p className="text-sm">Sign up our newsletter</p>
    </div>
    <form className="flex">
      <input type="email" placeholder="Enter your email" className="w-full md:w-96 px-4 py-2 rounded-l-md  text-black bg-white" />
      <button className="bg-orange-600  text-white px-6 py-2 rounded-r-md">SUBSCRIBE</button>
    </form>
  </div>

  {/* <!-- Main Footer Content --> */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 sm:px-16 px-6 py-10 border-t border-gray-700">
    
    {/* <!-- About Us --> */}
    <div>
      <h3 className="text-white font-semibold mb-4">ABOUT US</h3>
      <p className="text-sm mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris aliquet lacinia nulla ut laoreet.
      </p>
      <div className="flex space-x-4 text-white">
        <i className="fab fa-facebook-f"></i>
        <i className="fab fa-whatsapp"></i>
        <i className="fab fa-instagram"></i>
        <i className="fab fa-skype"></i>
        <i className="fab fa-youtube"></i>
      </div>
    </div>

    {/* <!-- Information --> */}
    <div>
      <h3 className="text-white font-semibold mb-4">INFORMATION</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="#">About</a></li>
        <li><a href="#">Delivery information</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Sales</a></li>
        <li><a href="#">Terms & Conditions</a></li>
        <li><a href="#">EMI Payment</a></li>
      </ul>
    </div>

    {/* <!-- Account --> */}
    <div>
      <h3 className="text-white font-semibold mb-4">ACCOUNT</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="#">My Account</a></li>
        <li><a href="#">My Orders</a></li>
        <li><a href="#">Returns</a></li>
        <li><a href="#">Shipping</a></li>
        <li><a href="#">Wishlist</a></li>
        <li><a href="#">Account Details</a></li>
      </ul>
    </div>

    {/* <!-- Store --> */}
    <div>
      <h3 className="text-white font-semibold mb-4">STORE</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="#">Affiliate</a></li>
        <li><a href="#">Discounts</a></li>
        <li><a href="#">Sale</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">All Collections</a></li>
      </ul>
    </div>

    {/* <!-- Contact Us --> */}
    <div>
      <h3 className="text-white font-semibold mb-4">CONTACT US</h3>
      <p classNamen="text-sm mb-2">If you have any query, please contact us</p>
      <a href="mailto:mohamedmuktar986@gmail.com" className="text-red-400 text-sm hover:underline">mohamedmuktar986@gmail.com</a>
      <p className="flex items-center text-sm mt-2"><i className="fas fa-map-marker-alt mr-2"></i> Mogadishu, Somalia</p>
      <a href="https://wa.me/252615948459" target="_blank" rel="noopener noreferrer" className="flex items-center text-sm mt-2 text-green-400"><i className="fab fa-whatsapp mr-2"></i> +252-615-94-84-59</a>
    </div>
  </div>

  {/* <!-- Bottom --> */}
  <div className="border-t border-gray-700 text-center text-sm py-4 px-4">
    <p>&copy; Copyright.2022. All Right Reserved</p>
  </div>
</footer>



    </div>
}

export default Footer