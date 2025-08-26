import { useContext, useState } from "react";
import { CartContext } from "../../ContextAPIs/CartProvider";

const Courses = () => {
  const { coursesData, addCart, cart } = useContext(CartContext);
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;

  // Pagination calculation
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = coursesData.slice(indexOfFirstCourse, indexOfLastCourse);

  const totalPages = Math.ceil(coursesData.length / coursesPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="m-mt_16px">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {currentCourses.map((data, index) => {
          const inCart = cart.some((item) => item.id === data.id);
          return (
            <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col">
              <div className="relative w-full h-48">
                <img src={data?.photo} alt={data?.course_name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="text-gray-800 text-lg font-semibold mb-2">{data?.course_name}</h2>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex text-blue-500 text-md">★★★★★</span>
                    <span className="ml-2 text-gray-600 text-md font-bold">{data?.trainer_data?.name}</span>
                  </div>
                  <p className="text-gray-600 text-md mb-4">
                    Course Details <span className="text-blue-500">Show Details</span>
                  </p>
                  <hr />
                  <div className="mt-4 flex justify-between items-center">
                    <div>
                      <span className="line-through text-gray-400 text-sm">{data?.regular_price} TK</span>
                      <span className="text-green-600 text-md font-bold ml-2">
                        -{Math.round(((data?.regular_price - data?.discount_price) / data?.regular_price) * 100)}%
                      </span>
                      <span className="text-black text-lg font-bold ml-2">{data?.discount_price} TK</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => addCart(data)}
                    disabled={inCart}
                    className={`w-full py-2 px-4 font-bold text-md rounded ${
                      inCart ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                  >
                    {inCart ? "Added" : "Add To Cart"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-6">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-purple-500 text-white rounded disabled:bg-gray-300"
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === idx + 1 ? "bg-purple-700 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {idx + 1}
          </button>
        ))}
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-purple-500 text-white rounded disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Courses;
