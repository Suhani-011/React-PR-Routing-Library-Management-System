import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

const DisplayBook = () => {
  
  const [searchText, setSearchText] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortType, setSortType] = useState("");
  
  const [books,Setbooks] =useState([]);

  useEffect(()=>{
    let data=JSON.parse(localStorage.getItem("Books"));
    Setbooks(data || []);
  },[])

  const deleteBook=(id)=>{
    let newbooks=books.filter((b)=> b.id !== id)
    Setbooks(newbooks);
    localStorage.setItem("Books",JSON.stringify(newbooks));
  }

  const handleToast = (message) => {
    Toastify({
      text: message,
      duration: 2000,
      gravity: "top",
      position: "right",
      backgroundColor: "#1f2937",
    }).showToast();
  };

  let processedBooks = [...books];

  if (searchText !== "") {
    processedBooks = processedBooks.filter((b) =>
      b.title.toLowerCase().includes(searchText.toLowerCase()) ||
      b.author.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  if (filterCategory !== "all") {
    processedBooks = processedBooks.filter(
      (b) => b.category === filterCategory
    );
  }

  if (sortType === "title-asc") {
    processedBooks.sort((a, b) => a.title.localeCompare(b.title));
  }
  else if (sortType === "title-desc") {
    processedBooks.sort((a, b) => b.title.localeCompare(a.title));
  }

  return (
   <div className="bg-white dark:bg-gray-900 min-h-screen">
        <div className="max-w-screen-xl py-25 mx-auto md:px-0 px-5">

          <div className="flex justify-between pt-10">
            <h1 className="text-white sm:text-3xl text-xl font-semibold">Book List</h1>
            
            <Link to={'/add'} className="text-white bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg">
              Add a New Book
            </Link>
          </div>

          {/* FILTERS */}
          <div className="mt-8 mb-6 flex flex-col sm:flex-row gap-4">

            <input
              type="text"
              placeholder="Search by title or author"
              className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5
                        dark:bg-gray-700 dark:text-white"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <select
              className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5
                        dark:bg-gray-700 dark:text-white"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="Fiction">Fiction</option>
              <option value="Education">Education</option>
              <option value="Technology">Technology</option>
            </select>

            <select
              className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5
                        dark:bg-gray-700 dark:text-white"
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
            >
              <option value="">No Sort</option>
              <option value="title-asc">Title A–Z</option>
              <option value="title-desc">Title Z–A</option>
            </select>

          </div>

          {/* TABLE */}
          <div className="relative shadow-md sm:rounded-lg mt-10 h-[70vh] overflow-auto">

            {
              processedBooks.length > 0 ? (
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">

                  <thead className="text-xs uppercase bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3">Sr No.</th>
                      <th className="px-6 py-3">Title</th>
                      <th className="px-6 py-3">Author</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {
                      processedBooks.map((b,idx)=>(
                        <tr key={b.id} className="bg-white border-b dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-600">

                          <td className="px-6 py-4 text-white">{idx+1}</td>
                          <td className="px-6 py-4">{b.title}</td>
                          <td className="px-6 py-4">{b.author}</td>
                          <td className="px-6 py-4">{b.category}</td>
                          <td className="px-6 py-4">{b.status}</td>
                          <td className="px-6 py-4">{b.publishDate}</td>

                          <td className="px-6 py-4 flex gap-3">
                            <Link to={`/edit/${b.id}`} className="text-blue-600 hover:underline">Edit</Link>
                            
                            <button
                              className="text-red-600 hover:underline"
                              onClick={()=>{
                                deleteBook(b.id);
                                handleToast("Book deleted 🗑️");
                              }}
                            >
                              Delete
                            </button>
                          </td>

                        </tr>
                      ))
                    }
                  </tbody>

                </table>
              ) : (
                <div className="w-full h-[250px] bg-gray-50 dark:bg-gray-600 flex justify-center items-center text-2xl text-gray-300">
                  No Books Found
                </div>
              )
            }

          </div>

        </div>
    </div>
  )
}

export default DisplayBook