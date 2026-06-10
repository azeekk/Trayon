import React from 'react'

const Footer = () => {
  return (
 <footer class="bg-black text-white py-16">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-4 gap-10">

      <div>
        <h3 class="text-2xl font-bold mb-4">
          FurniCraft
        </h3>
        <p class="text-gray-400">
          Premium furniture for modern living.
        </p>
      </div>

      <div>
        <h4 class="font-semibold mb-4">
          Quick Links
        </h4>
        <ul class="space-y-2 text-gray-400">
          <li>Home</li>
          <li>Shop</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold mb-4">
          Categories
        </h4>
        <ul class="space-y-2 text-gray-400">
          <li>Sofas</li>
          <li>Beds</li>
          <li>Tables</li>
          <li>Office</li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold mb-4">
          Contact
        </h4>
        <p class="text-gray-400">
          hello@furnicraft.com
        </p>
      </div>

    </div>

    <div class="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
      © 2026 FurniCraft. All rights reserved.
    </div>
  </div>
</footer>
  )
}

export default Footer
