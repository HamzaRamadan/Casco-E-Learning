import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const Pagination = () => {

        const [currentPage, setCurrentPage] = useState(1);
      const totalPages = 5; 
    
      const handleClick = (page: number) => {
        setCurrentPage(page);
        console.log("انتقلت للصفحة:", page);
      }; 

  return (
    <>

      {/* Pagination */}
      <div className="mt-10 mb-10 flex items-center justify-center space-x-2">
        {/* Prev */}
        <button
          disabled={currentPage === 1}
          onClick={() => handleClick(currentPage - 1)}
          className={`px-3 py-1 rounded-lg border ${
            currentPage === 1
              ? "text-gray-400  border-gray-200 cursor-not-allowed"
              : "text-gray-700 bg-[#3B99CC] border-gray-300 hover:bg-[#34a3df]"
          }`}
        >
          <ChevronLeft />
        </button>

        {/* Numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handleClick(page)}
            className={`px-3 py-1 rounded-lg border ${
              currentPage === page
                ? " text-[#3B99CC] font-bold border-[#3B99CC]"
                : "text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={currentPage === totalPages}
          onClick={() => handleClick(currentPage + 1)}
          className={`px-3 py-1 rounded-lg border ${
            currentPage === totalPages
              ? "text-gray-400  border-gray-200 cursor-not-allowed"
              : "text-gray-700 bg-[#3B99CC] border-gray-300 hover:bg-[#34a3df]"
          }`}
        >
         <ChevronRight />
        </button>
      </div>
</>
  )
}

export default Pagination