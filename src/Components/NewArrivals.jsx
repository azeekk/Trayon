import React from 'react'

const NewArrivals = () => {
  return (
    <section class="py-20 bg-gray-100">
  <div class="max-w-7xl mx-auto px-6">
    <div class="flex justify-between items-center mb-12">
      <h2 class="text-4xl font-bold">New Arrivals</h2>
      <button class="border border-black px-5 py-2 rounded-lg">
        View All
      </button>
    </div>

    <div class="grid lg:grid-cols-3 gap-8">
      <div class="bg-white rounded-xl overflow-hidden">
        <img src="arrival1.jpg" class="w-full h-80 object-cover" />
        <div class="p-6">
          <h3 class="font-semibold text-xl">
            Modern Wooden Chair
          </h3>
          <p class="text-gray-600 mt-2">
            Elegant and comfortable design.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default NewArrivals
