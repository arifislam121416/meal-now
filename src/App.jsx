import Foodsection from './component/foodSection/Foodsection'
import './App.css'
import Navbar from './component/Navbar/Navbar'
import { Suspense } from 'react'

const foodDataRes = fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a").then(res=>res.json())

function App() {
 

  return (
    <>
  <Navbar></Navbar>
 <Suspense fallback={<p>Loding....</p>}>
   <Foodsection foodDataRes={foodDataRes}></Foodsection>
 </Suspense>
    </>
  )
}

export default App
