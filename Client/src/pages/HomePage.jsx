import React from 'react'
import Header from '../components/homepageUI/Header'
import Navbar from '../components/homepageUI/Navbar'
import TopView from '../components/homepageUI/TopView'
import View from '../components/homepageUI/View'
import Pagination from '../components/homepageUI/Pagination'


const HomePage = () => {
  return (
    <div className='bg-neutral-900 w-screen h-screen'>
     
            
          
          <Header/>

          <Navbar/>
          
          <TopView/>

          <View/>

          <Pagination/>

     
    </div>
  )
}

export default HomePage
