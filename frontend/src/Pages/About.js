import React from 'react'
import abtimg from '../Asset/Images/about_img.png'

function About() {
  return (
    <div className="bg-white text-gray-800 px-8 md:px-20 py-16">
      <div className="max-w-6xl mx-auto mr-6">
       <header className="text-center mb-16">
         <div className="flex justify-center pr-10">
          <h2 className="text-xl font-light uppercase tracking-wide flex items-center gap-2 mb-10">
          About <span className="font-semibold">Us</span>
          <span className="w-10 h-[2px] bg-gray-800"></span>
        </h2>
        </div>
    </header>


        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src={abtimg}
              alt="About Us"
              className="rounded-lg shadow-md"
            />
          </div>
          <div className="space-y-5 leading-relaxed text-gray-600">
            <p>
              Forever was born out of a passion for innovation and a desire to
              revolutionize the way people shop online. Our journey began with a
              simple idea: to provide a platform where customers can easily
              discover, explore, and purchase a wide range of products from the
              comfort of their homes.
            </p>

            <p>
              Since our inception, we’ve worked tirelessly to curate a diverse
              selection of high-quality products that cater to every taste and
              preference. From fashion and beauty to electronics and home
              essentials, we offer an extensive collection sourced from trusted
              brands and suppliers.
            </p>

            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Our Mission</h3>
              <p>
                Our mission at Forever is to empower customers with choice,
                convenience, and confidence. We’re dedicated to providing a
                seamless shopping experience that exceeds expectations—from
                browsing and ordering to delivery and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-20">
        <h2 className="text-xl font-light uppercase tracking-wide flex items-center gap-2 mb-10">
          Why <span className="font-semibold">Choose Us</span>
          <span className="w-10 h-[2px] bg-gray-800"></span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border p-8 text-center rounded-lg shadow-sm hover:shadow-md transition">
            <h4 className="font-semibold text-gray-800 uppercase mb-3">
              Quality Assurance
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              We meticulously select and vet each product to ensure it meets our
              stringent quality standards.
            </p>
          </div>
          <div className="border p-8 text-center rounded-lg shadow-sm hover:shadow-md transition">
            <h4 className="font-semibold text-gray-800 uppercase mb-3">
              Convenience
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              With our user-friendly interface and hassle-free ordering process,
              shopping has never been easier.
            </p>
          </div>
          <div className="border p-8 text-center rounded-lg shadow-sm hover:shadow-md transition">
            <h4 className="font-semibold text-gray-800 uppercase mb-3">
              Exceptional Customer Service
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our team of dedicated professionals is here to assist you the way,
              ensuring your satisfaction is our top priority.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
