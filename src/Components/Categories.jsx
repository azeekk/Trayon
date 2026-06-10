import React from 'react'

const Categories = () => {
  return (
    <section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-6">
    <h2 class="text-4xl font-bold text-center mb-12">
      Shop By Category
    </h2>

    <div class="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Sofas</h3>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Beds</h3>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Chairs</h3>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Tables</h3>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Storage</h3>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl text-center hover:shadow-lg">
        <h3 class="font-semibold text-xl">Office</h3>
      </div>
    </div>
  </div>
</section>
  )
}

export default Categories
