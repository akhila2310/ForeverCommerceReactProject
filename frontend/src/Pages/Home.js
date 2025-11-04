import React from 'react'
import Header from '../Component/Header'
import Banner from '../Component/Banner'
import Grid from '../Component/Grid'
import Grid2 from '../Component/Grid2'
import Form from '../Component/Form'
import Footer from '../Component/Footer'
import Collection from './Collection'
import Signupform from './Signupform'
import Product from './Product'


function Home() {
  return (
  <>
    <Banner />
    <Grid title1="LATEST" title2="COLLECTIONS" limit={10} />
    <Grid title1="BEST" title2="SELLER" limit={5} />
    
  
</>
    
  )
}

export default Home
