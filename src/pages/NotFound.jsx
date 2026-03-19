import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <div className="bg-red-900 h-screen flex justify-center items-center text-white">
      <div className="text-center">
        <h1 className="text-6xl mb-4">404</h1>
        <p>Page Not Found</p>
        <Link to="/" className="bg-white text-black px-4 py-2 mt-4 inline-block">
          Go Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound