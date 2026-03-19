import { Link } from "react-router-dom";
import banner from "../assets/banner.png";

const Home = () => {
  return (
    <div className="bg-gray-900 text-white h-screen flex items-center overflow-hidden">
      
      <div className="container mx-auto px-6 max-w-7xl">

        <div className="flex flex-col md:flex-row items-center justify-between">

          {/* LEFT */}
          <div className="w-full md:w-1/2 text-center md:text-left">

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Library Management System
            </h1>

            <p className="text-gray-300 mb-8 text-lg">
              Manage books, categories and availability easily.
            </p>

            <div className="flex justify-center md:justify-start gap-4">
              <Link
                to="/add"
                className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Add Book
              </Link>

              <Link
                to="/books"
                className="bg-gray-700 px-6 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                View Books
              </Link>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center">

            <img
              src={banner}
              alt="Library"
              className="w-full max-w-xl md:max-w-2xl object-contain"
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;