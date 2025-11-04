import React from 'react'

function Form() {
  return (
    <div>
        <section className="py-16 bg-white">
      <div className="max-w-2xl mx-auto text-center px-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Subscribe now & get <span className="font-bold">20% off</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
        <form className="mt-6 flex shadow-sm">
          <input type="email" placeholder="Enter your email id" className="flex-1 px-4 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-black" />
          <button type="submit" className="px-6 py-3 bg-black text-white font-medium rounded-r-md hover:bg-gray-800 transition" >SUBSCRIBE</button>
        </form>
      </div>
    </section>
      
    </div>
  )
}

export default Form
