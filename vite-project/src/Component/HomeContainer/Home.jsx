import React, { useEffect, useState } from 'react'
import HomeContentCards from './HomeContentCards'
import axios from "axios";
import { useOutletContext } from 'react-router-dom';
import Footer from '../FooterComp/Footer';
import Hero from './HeroComp/Hero';


//  const Home = () => {
//     let [Data, setdata] = useState([])
//     // let {message} = useOutletContext()

//     let {search}=useOutletContext([])

//          async function fetchdata(){
//             // let data = await fetch("https://fakestoreapi.com/products")
//             // let finaldata = await data.json()
//             // setdata(finaldata)


//             let data = await axios("https://fakestoreapi.com/products")
//             setdata(data.data)
//             //console.log(finaldata)
//         }
//        // fetchdata()

//        useEffect(()=>{
//         fetchdata()
//        },[])
//       //  console.log(Data)

//        function handleSearch(){
//         let filteredData = Data.filter((product)=>(
//           product.category.toLowerCase().includes(search.toLowerCase())
//         ));
//         console.log(filteredData);
//        }
//        handleSearch();


//       return (
//         <div className='w-full bg-black flex flex-wrap gap-y-20 gap-x-16 items-center justify-center pt-16'>
//             {Data.map((items)=>
//                     <HomeContentCards 
//                     key={items.id}
//                     ImageUrl = {items.image} 
//                     title = {items.title}
//                     description ={items.description}
//                     price = {items.price} 
//                     id = {items.id}/>

//             )}
//         </div>
//         // <>

//         // <h1>{message}</h1>
//         // </>
//       )}

// export default Home





const Home = () => {

  let [Data, setdata] = useState([])
  let { search } = useOutletContext()
  const [categoryFilter, setCategoryFilter] = useState(""); // local button filter

  // Filter: search + category (both partial match)
  // Updated this section to combine search + category filter
  const displayData = Data.filter((item) => {
    const titleLower = item.title.toLowerCase();
    const categoryLower = item.category.toLowerCase();

    const matchesSearch = search
      ? titleLower.includes(search.toLowerCase())
      : true;

    const matchesCategory = categoryFilter
  ? categoryLower === categoryFilter.toLowerCase()
  : true;
    return matchesSearch && matchesCategory;
  });

 const categories = [...new Set(Data.map(item => item.category))];

  async function fetchdata() {
    let data = await axios.get("https://fakestoreapi.com/products")
    setdata(data.data)
  }

  useEffect(() => {
    fetchdata()
  }, [])

  // Previous filtering (commented for reference)
  // let filteredData = Data.filter((product) =>
  //   product.category.toLowerCase().includes(search.toLowerCase())
  // )
  // console.log(search)
  // console.log(filteredData)
  // let displayData = filteredData.length > 0 ? filteredData : Data

  return (
    <>
    <Hero/>
    <div className="w-full bg-black pt-16">

      {/* Category Buttons */}
      <div className="flex gap-4 mb-8 flex-wrap justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded font-semibold ${
              categoryFilter.toLowerCase() === cat.toLowerCase()
                ? "bg-green-500 text-white"
                : "bg-blue-500 text-white hover:bg-blue-600"
            } transition`}
          >
            {cat}
          </button>
        ))}

        {/* Optional: Clear button */}
        <button
  onClick={() => setCategoryFilter("")}
  className="px-4 py-2 rounded font-semibold bg-red-500 text-white hover:bg-red-600 transition"
>
  Clear
</button>
      </div>

      {/* Products */}
      <div className="flex flex-wrap gap-y-20 gap-x-16 items-center justify-center">
        {displayData?.map((items) => (
          <HomeContentCards
            key={items.id}
            imgUrl={items.image}
            title={items.title}
            description={items.description}
            price={items.price}
            id={items.id}
          />
        ))}
      </div>

      <Footer />
    </div>
    </>
  )
}

export default Home