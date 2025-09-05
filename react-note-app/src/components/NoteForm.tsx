interface NoteFormProps{
    noteText:string,
    setNoteText:(note:string)=>void,
    characterCount:number,
    setCharacterCount:(count:number)=>void,
    addNote:()=>void
}
export default function NoteForm({noteText,setNoteText,characterCount,setCharacterCount,addNote}:NoteFormProps) {
    const handleInput = (e:React.ChangeEvent<HTMLInputElement>)=>{
         
        const text = e.target.value
        if(text.length<=100){
            setNoteText(text)
            setCharacterCount(text.length)
        }
    }
  return (
    <div className="bg-blue-300 h-40 p-4 rounded-lg shadow-lg flex flex-col justify-between">
      <input type="text" placeholder="Add Notes" className="outline-none placeholder-gray-500" value={noteText} onChange={handleInput}/>
      <div className="flex justify-between">
        <p className="text-sm">{100 -  characterCount} remaining</p>
        <button className="px-2 py-0.5 bg-blue-500 p-2 rounded-full text-white cursor-pointer text-sm" onClick={()=>addNote()}>
          Save
        </button>
      </div>

    </div> 
  )
}
