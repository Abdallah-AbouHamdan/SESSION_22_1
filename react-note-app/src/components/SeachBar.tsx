interface SeachBarProps{
    searchQuery:string,
    setSearchQuery:(query:string)=>void,
}

export const SeachBar = ({searchQuery,setSearchQuery}:SeachBarProps) => {
  return (
    <div className='flex'>
        <input type="text" placeholder='Seach for notes ... ' className="outline-none bg-blue-200 p-3 rounded-full placeholder-gray-600 flex-grow " value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)}/>
    </div>
  )
}
