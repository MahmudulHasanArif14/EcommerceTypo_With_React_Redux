import React from 'react'
import { GoArrowRight } from "react-icons/go";

const Categories = () => {
  return (
    <div>
      <div className="px-4 mt-8">
        {/* left content */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Browse By Category</h2>
          <p>Explore Our curated selections across various domains</p>
        </div>

        <div>
          <button>View All Categories</button>
          <GoArrowRight />
        </div>
      </div>
    </div>
  );
}

export default Categories