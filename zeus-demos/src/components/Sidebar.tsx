import useNotesStore from "../notesStore"


const Sidebar = () => {

    const { notes, search, noteColor, setSearch, setNotes, selectNote } = useNotesStore();


    const doAnthing = () => {
        // console.log(search)
        // console.log(notes)
        console.log(typeof noteColor)
    };


    const filterNotes = () => {

        let filteredNotes = notes;

        if(search) {
            filteredNotes = notes.filter((note) => note.text.toLowerCase().includes(search.toLowerCase()));
            return filteredNotes;
        }
        
        return filteredNotes;
    };

    const filteredNotes = filterNotes();

  return (


    <div className="w-[30vh] h-screen p-4 rounded-lg bg-white shadow-lg border border-gray-400 flex flex-col">
        <input 
        type="text"
        placeholder="Search Notes..."
        className="w-full p-2 rounded border border-gray-300"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <span className="block border border-gray-200 mt-2"></span>
        <div className="mt-4 h-full overflow-y-auto flex flex-col space-y-5">

            {
                filteredNotes.length !== 0 ? (filteredNotes.map((note, index) => (
                    <div
                    onClick={() => selectNote(index)}
                    key={index}
                    className="max-w-full shadow-lg border-gray-200 rounded-lg p-3"
                    >
                    <div
                    style={{ backgroundColor: note.color  }}
                    className="inline-block mr-3 w-4 h-4 border rounded-full"
                    />
                    <p className="inline break-words">{note.text}</p>
                    </div>
                ))) : (
                    <div className="border border-gray-300 rounded-2xl bg-gray-50 text-2xl text-stone-400 flex-1 flex items-center justify-center">
                        Add notes
                    </div>
                )
            }

        </div>
        {/* <button onClick={doAnthing}>do anything</button> */}
    </div>

  )
}

export default Sidebar