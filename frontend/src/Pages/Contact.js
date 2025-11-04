import React from "react";
import cnctimg from '../Asset/Images/contact_img.png'

function Contact() {
  return (
    <div className="bg-white text-gray-800 px-8 md:px-20 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center pr-10">
        <h2 className="text-xl font-light uppercase tracking-wide flex items-center gap-2 mb-10">
          Contact <span className="font-semibold">Us</span>
          <span className="w-10 h-[2px] bg-gray-800"></span>
        </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src={cnctimg}
              alt="Contact Us"
              className="rounded-lg shadow-md"
            />
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-gray-800 uppercase mb-2">
                Our Store
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                54709 Willms Station <br />
                Suite 350, Washington, USA
              </p>
              <p className="mt-3 text-gray-600 text-sm">
                Tel: (415) 555-0132 <br />
                Email: greatstackdev@gmail.com
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 uppercase mb-2">
                Careers at Forever
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Learn more about our teams and job openings.
              </p>
              <button className="border border-gray-800 px-5 py-2 text-sm font-medium rounded-md hover:bg-gray-800 hover:text-white transition">
                Explore Jobs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
