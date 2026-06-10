import React from 'react'

const Testimonials = () => {
  return (
    <section class="py-20 bg-white">
  <div class="max-w-6xl mx-auto px-6">
    <h2 class="text-4xl font-bold text-center mb-12">
      What Our Customers Say
    </h2>

    <div class="grid md:grid-cols-3 gap-8">
      <div class="bg-gray-100 p-8 rounded-xl">
        <p class="text-gray-600">
          "Excellent quality furniture and fast delivery."
        </p>
        <h4 class="font-semibold mt-4">
          John Doe
        </h4>
      </div>

      <div class="bg-gray-100 p-8 rounded-xl">
        <p class="text-gray-600">
          "Beautiful designs and great customer support."
        </p>
        <h4 class="font-semibold mt-4">
          Sarah Smith
        </h4>
      </div>
    </div>
  </div>
</section>
  )
}

export default Testimonials
