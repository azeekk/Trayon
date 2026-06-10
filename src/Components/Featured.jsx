import React from 'react'

const Featured = () => {
  return (
 <section class="py-20 bg-gray-50">
  <div class="max-w-7xl mx-auto px-6">
    <h2 class="text-4xl font-bold text-center mb-12">
      Featured Products
    </h2>

    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="bg-white rounded-xl overflow-hidden shadow">
        <img src="product1.jpg" alt="" class="w-full h-64 object-cover" />
        <div class="p-5">
          <h3 class="font-semibold text-xl">Luxury Sofa</h3>
          <p class="text-gray-600 mt-2">$899</p>
          <button class="mt-4 w-full bg-black text-white py-2 rounded-lg">
            Add To Cart
          </button>
        </div>
      </div>

    </div>
  </div>
</section>
  )
}

export default Featured
