import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

const AddBook = () => {

    const [input,Setinput] =useState({
        title:"",author:"",category:"",status:"",publishDate:"",description:""
 });

 const [books,Setbooks] =useState(()=>{
    return JSON.parse(localStorage.getItem("Books")) ||[];
 });

const navigate= useNavigate();
const[error,setErrors]=useState({});

 useEffect(()=>{
    localStorage.setItem("Books" ,JSON.stringify(books));
 },[books]);

 const handleChange =(e)=>{
    Setinput({...input,[e.target.name||e.target.id]:e.target.value});
    setErrors({...error,[[e.target.name||e.target.id]+"Error"]:""});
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

 const handleSubmit =(e)=>{
    e.preventDefault();

    const book={
        id:Date.now(),
        ...input
    }

    const errors={};

    if(input.title.trim()==="") errors.titleError="Enter title"
    if(input.author.trim()==="") errors.authorError="Enter author"
    if(input.category==="") errors.categoryError="Select category"
    if(input.status==="") errors.statusError="Select status"
    if(input.publishDate==="") errors.publishDateError="Select date"
    if(input.description==="") errors.descriptionError="Enter description"

    setErrors(errors);
    if(Object.keys(errors).length>0) return;

    Setbooks([...books,book])
    handleToast("Book Added successfully 📚");
    navigate('/books')
}

  return (
    <div className="bg-white dark:bg-gray-900 h-auto pb-10">
        <div className="max-w-screen-xl py-18 mx-auto pt-10">

          <div className="flex justify-center">
            <h1 className="text-white text-3xl font-semibold">Add a New Book</h1>
          </div>

          <form className="max-w-sm mx-auto mt-10" onSubmit={handleSubmit}>

            {/* TITLE */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Book Title:</label>
              <input type="text" id="title" value={input.title} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white"
                placeholder="Enter book title"/>
              <p className="text-red-500 text-sm">{error.titleError}</p>
            </div>

            {/* AUTHOR */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Author:</label>
              <input type="text" id="author" value={input.author} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white"
                placeholder="Enter author name"/>
              <p className="text-red-500 text-sm">{error.authorError}</p>
            </div>

            {/* CATEGORY */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Category:</label>
              <select id="category" value={input.category} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white">
                <option value="">Select Category</option>
                <option>Fiction</option>
                <option>Education</option>
                <option>Technology</option>
              </select>
              <p className="text-red-500 text-sm">{error.categoryError}</p>
            </div>

            {/* STATUS */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Status:</label>
              <select id="status" value={input.status} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white">
                <option value="">Select Status</option>
                <option>Available</option>
                <option>Issued</option>
              </select>
              <p className="text-red-500 text-sm">{error.statusError}</p>
            </div>

            {/* DATE */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Publish Date:</label>
              <input type="date" id="publishDate" value={input.publishDate} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white"/>
              <p className="text-red-500 text-sm">{error.publishDateError}</p>
            </div>

            {/* DESCRIPTION */}
            <div className="mb-5 sm:px-0 px-5">
              <label className="block mb-2 text-sm font-medium text-white">Description:</label>
              <textarea id="description" value={input.description} onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg w-full p-2.5 dark:bg-gray-700 dark:text-white"/>
              <p className="text-red-500 text-sm">{error.descriptionError}</p>
            </div>

            {/* BUTTON */}
            <div className="text-center sm:px-0 px-5">
              <button className="bg-blue-700 hover:bg-blue-800 px-6 py-2 rounded text-white">
                Submit
              </button>
            </div>

          </form>

        </div>
    </div>
  )
}

export default AddBook