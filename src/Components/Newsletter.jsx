import React from 'react'

const Newsletter = () => {
  return (
    <section class="py-20 bg-gray-900 text-white">
  <div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-4xl font-bold mb-4">
      Subscribe To Our Newsletter
    </h2>

    <p class="text-gray-300 mb-8">
      Get updates on new collections and special offers.
    </p>

    <div class="flex flex-col md:flex-row gap-4">
      <input
        type="email"
        placeholder="Enter your email"
        class="flex-1 px-5 py-4 rounded-lg text-black"
      />

      <button class="bg-white text-black px-8 py-4 rounded-lg font-semibold">
        Subscribe
      </button>
    </div>
  </div>
</section>
  )
}

export default Newsletter
