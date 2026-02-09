import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const App = () => {

  const [note, setNote] = useState([
    {
      title: 'title 1',
      description: 'desc 1'
    },
    {
      title: 'title 2',
      description: 'desc 2'
    },
    {
      title: 'title 3',
      description: 'desc 3'
    },
  ])

  function fetchNote() {
    axios.get("http://localhost:3000/api/notes")
      .then(res => {
        setNote(res.data.note)
      })
  }



  useEffect(() => {
    fetchNote()
  }, [])

  function handleSubmit(e) {
    e.preventDefault();
    const { title, description } = e.target.elements;
    axios.post("http://localhost:3000/api/notes", {
      title: title.value,
      description: description.value
    }).then(res => {
      console.log(res.data)
      fetchNote()
    })

    title.value = "";
    description.value = "";
  }

  function deleteNote(noteID){
    axios.delete("http://localhost:3000/api/notes/" + noteID)
    .then(res=>{
      console.log(res.data)
      fetchNote();
    })
  }

  return (
    <>

      <form onSubmit={handleSubmit} >
        <input type="text" placeholder='enter title...' name='title' />
        <input type="text" placeholder='enter description...' name='description' />
        <button>create note</button>
      </form>

      <div className="notesContainer">
        {
          note.map((item, id) => {
            return <div className='note' key={id} >
              <h1>{item.title}</h1>
              <p>{item.description}</p>
              <button onClick={()=>deleteNote(item._id)} >Delete</button>
            </div>
          })
        }
      </div>
    </>
  )
}

export default App