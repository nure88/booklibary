import React, { useEffect, useState } from 'react'
import Nav from './Components/Nav';

const App = () => {
const [bookimg, setBookImg] = useState("");
// console.log(bookimg);

const [booksTitle, setbooksTitle] = useState("");
// console.log(setbooksTitle);

const[discription, setDiscription] = useState("")

const [books, setBooks] = useState([]);
// console.log(books);
const[count, setCount] = useState(0);

const getAllItems =async() => {
const res = await  fetch(`http://localhost:5000/books`);
const data =await res.json();
setBooks(data)
}


useEffect(() => {
getAllItems();
},[]);



const submitHandler = async(e) => {
  e.preventDefault();
  const newBook = {
    image: bookimg,
    title:booksTitle,
discription:discription
  };

await fetch(`http://localhost:5000/books`,{
  method: "POST",
  body:JSON.stringify(newBook),
  headers: {
    "Content-Type": "application/json"
  }
});

await getAllItems();

setBookImg("");
setbooksTitle("");
setDiscription("");
};


const removeHandeler = async(bookId) => {
await fetch(`http://localhost:5000/books/${bookId}`,{
  method: "DELETE"
});
await getAllItems();
}

const cartCount = () => {
  setCount((pre) => pre + 1)
}
  return (
    <div className='min-w-screen flex flex-col items-center justify-center bg-gray-200'>
<Nav />
    <form onSubmit={submitHandler} className='flex flex-col items-center min-w-screen p-6 gap-5' >
<input value={bookimg} onChange={(e) => setBookImg(e.target.value)} type="text" placeholder='image URL'className='bg-white border-2 rounded shadow text-slate-500 p-1' />
<input value={booksTitle} onChange={(e) => setbooksTitle(e.target.value)} type="text" placeholder='image Title' className='bg-white border-2 rounded shadow text-slate-500  p-1' />
<input value={discription} onChange={(e) => setDiscription(e.target.value)} type="text" placeholder='image discription' className='bg-white border-2 rounded shadow text-slate-500  p-1' />

<button type='submit' className='bg-green-500 py-1 px-1 rounded text-white hover:shadow'>Add to Book</button>
    </form>
      <div className=''>
        <h1 className='text-center bg-white my-5 h-20 flex items-center justify-center text-2xl'>All image count :<h2 className='font-bold mx-2 text-green-500 text-6xl'>{books.length}</h2> </h1>
        <div className='grid grid-cols-1 min-w-full lg:grid-cols-3 md:grid-cols-3 gap-10'>
          {
 books.map((book) => (
<div key={book.id} className='p-2 bg-blue-400 shadow-lg w-2xs rounded-2xl'>
  <img src={book.image} alt="" className='w-full h-50 rounded' />
 <div>
   <h2 className='text-center text-lg text-green-900 hover:text-fuchsia-700 animate-bounce'>{book.title}</h2>
   <p className='text-sm text-gray-200'>{book.discription}</p>
   <button className='bg-blue-600 text-white p-1 my-2 rounded' onClick={() =>removeHandeler(book.id)}>Delete book</button>
 </div>

</div>
 ))
          }
        </div>
      </div>
    </div>
  )
}

export default App