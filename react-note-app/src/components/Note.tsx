import { FaTrash } from 'react-icons/fa'

interface NoteProps{
    note:{
        id:number,
        text:string,
        date:string
    }
    deletNote:(id:number)=>void,
}

export default function Note({note,deletNote }:NoteProps) {
  return (
    <div className="bg-blue-200 h-40 p-4 rounded-lg shadow-lg flex flex-col justify-between">
          <p>{note.text}</p> 
          <div className="flex justify-between">
            <p className="text-sm">{note.date}</p>
            <button className="bg-blue-500 p-2 rounded-full text-white cursor-pointer " onClick={()=>deletNote(note.id )}>
              <FaTrash size= {12}/>
            </button>
          </div>
    </div>
  )
}
