import React from 'react'
import icon1 from '../Asset/Images/exchange_icon.png'
import icon2 from '../Asset/Images/quality_icon.png'
import icon3 from '../Asset/Images/support_img.png'
function Grid2() {
  return (
    <div>
      <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="flex justify-center mb-4">
              <img src={icon1} alt="Exchange Policy" className="w-10 h-10" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">
              Easy Exchange Policy
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              We offer hassle free exchange policy
            </p>
          </div>
          <div>
            <div className="flex justify-center mb-4">
              <img src={icon2} alt="Return Policy" className="w-10 h-10" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">
              7 Days Return Policy
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              We provide 7 days free return policy
            </p>
          </div>
          <div>
            <div className="flex justify-center mb-4">
              <img src={icon3} alt="Customer Support" className="w-10 h-10" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">
              Best Customer Support
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              We provide 24/7 customer support
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Grid2

