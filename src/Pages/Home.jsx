import React from 'react'
import Header from "../Components/Header"
import Hero from "../Components/Hero"
import Categories from "../Components/Categories"
import Featured from "../Components/Featured"
import NewArrivals from "../Components/NewArrivals"
import Why from "../Components/Why"
import Testimonials from "../Components/Testimonials"
import Newsletter from "../Components/Newsletter"
import Footer from "../Components/Footer"
import Login from './Login'

const Home = () => {
  return (
    <>
    <Header />
    <Hero />
    <Categories />
    <Featured />
    <NewArrivals />
    <Why />
    <Testimonials />
    <Newsletter />
    <Footer /> 
    </>
  )
}

export default Home
