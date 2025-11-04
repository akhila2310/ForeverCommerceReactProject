import React from 'react'

function Footer() {
  return (
    <footer class="bg-white  py-10 md:py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row md:justify-between gap-12">

      <div class="w-full md:w-2/5 lg:w-1/3">
       <div class="font-logo text-2xl font-semibold text-gray-800 tracking-widest uppercase">
  FOREVER<span class="text-pink-500">•</span>
  </div>
        <p class="mt-4 text-sm text-gray-500 max-w-sm leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
      </div>

      <div class="flex flex-col sm:flex-row md:gap-24 lg:gap-32 w-full md:w-3/5 lg:w-2/3 justify-start md:justify-end">

        <div>
          <h3 class="text-sm font-medium text-gray-900 uppercase tracking-widest mb-4">
            COMPANY
          </h3>
          <ul class="space-y-2">
            <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">Home</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">About us</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">Delivery</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">Privacy policy</a></li>
          </ul>
        </div>

        <div class="mt-8 sm:mt-0">
          <h3 class="text-sm font-medium text-gray-900 uppercase tracking-widest mb-4">
            GET IN TOUCH
          </h3>
          <ul class="space-y-2">
            <li class="text-sm text-gray-500">+1-212-456-7890</li>
            <li class="text-sm text-gray-500">greatstackdev@gmail.com</li>
          </ul>
        </div>
      </div>
    </div>

    <div class=" mt-10 md:mt-16"></div>

</div>
</footer>
      
  )
}

export default Footer
