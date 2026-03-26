import React from 'react'
import { Link } from 'react-router-dom'

const HomeContentCards = ({ imgUrl, title, description, price, id }) => {
  return (
    <div className="w-[250px] bg-gradient-to-b from-gray-200 to-gray-700 
    rounded-xl p-4 flex flex-col shadow-lg border border-blue-500">

      {/* Image */}
      <img
        className="w-[120px] h-[120px] object-contain mx-auto mb-4"
        src={imgUrl}
        alt=""
      />

      {/* Title */}
      <h1 className="font-semibold text-[15px] text-left">
        {title.slice(0,30)}
      </h1>

      {/* Description */}
      <p className="text-[12px] text-gray-800 text-left mt-1">
        {description.slice(0,60)}...
      </p>

      {/* Price + Button */}
      <div className="flex items-center justify-between mt-3">

        <p className="font-bold text-[16px]">
          ₹ {price}
        </p>
         
        <Link to={`/productDetails/${id}`}>
        <button className="px-3 py-1 border border-blue-500 text-blue-500 
        rounded-md hover:bg-blue-500 hover:text-white transition">
          View Info
        </button>
        </Link>

      </div>

    </div>
  )
}

export default HomeContentCards