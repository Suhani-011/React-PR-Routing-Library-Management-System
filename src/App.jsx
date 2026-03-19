import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
// changed
import Home from "./pages/Home"
import AddBook from "./pages/AddBook"
import DisplayBook from "./pages/DisplayBook"
import EditBook from "./pages/EditBook"
import NotFound from "./pages/NotFound"


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/add' element={<AddBook />}></Route>
        <Route path='/books' element={<DisplayBook/>}></Route>
        <Route path='/edit/:id' element={<EditBook/>}></Route>
        <Route path='*' element={<NotFound/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App