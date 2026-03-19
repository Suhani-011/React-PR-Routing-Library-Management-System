import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Toastify from "toastify-js";

const EditBook = () => {

    const [input, Setinput] = useState({
        title:"",author:"",category:"",status:"",publishDate:"",description:""
    });

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        let books = JSON.parse(localStorage.getItem("Books")) || [];
        let book = books.find((b)=> b.id == id);
        Setinput(book);
    },[])

    const handleChange = (e)=>{
        Setinput({...input,[e.target.id]:e.target.value});
    }

    const update = (e)=>{
        e.preventDefault();

        let books = JSON.parse(localStorage.getItem("Books")) || [];

        let newBooks = books.map((b)=>{
            if(b.id == id){
                return input
            }
            return b;
        });

        localStorage.setItem("Books",JSON.stringify(newBooks));

        Toastify({text:"Updated",duration:2000}).showToast();

        navigate('/books');
    }

  return (
    <div className="bg-gray-900 text-white min-h-screen p-10">

      <h1 className="text-3xl mb-6">Edit Book</h1>

      <form onSubmit={update} className="space-y-4 max-w-md">

        <input id="title" value={input.title} onChange={handleChange} className="w-full p-2 text-black"/>
        <input id="author" value={input.author} onChange={handleChange} className="w-full p-2 text-black"/>

        <select id="category" value={input.category} onChange={handleChange} className="w-full p-2 text-black">
          <option>Fiction</option>
          <option>Education</option>
          <option>Technology</option>
        </select>

        <select id="status" value={input.status} onChange={handleChange} className="w-full p-2 text-black">
          <option>Available</option>
          <option>Issued</option>
        </select>

        <input type="date" id="publishDate" value={input.publishDate} onChange={handleChange} className="w-full p-2 text-black"/>

        <textarea id="description" value={input.description} onChange={handleChange} className="w-full p-2 text-black"/>

        <button className="bg-green-600 px-4 py-2">Update</button>

      </form>

    </div>
  )
}

export default EditBook