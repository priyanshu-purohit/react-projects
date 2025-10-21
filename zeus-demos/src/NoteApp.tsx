import useNotesStore from "./notesStore"
import Sidebar from './components/Sidebar';
import { AiOutlinePlus } from 'react-icons/ai';

const NoteApp = () => {

    
  const {
    editorContent,
    noteColor,
    currentNoteIndex,


    setEditorContent,
    setNoteColor,


    addOrUpdateNotes,
  } = useNotesStore();

  return (
    <div className="h-screen flex">
        {/* Sidebar */}
        <Sidebar />
        {/* Main Area */}
        <div className="w-2/3 p-8">
          <textarea
            className="border border-gray-400 rounded w-[60vh] h-[50vh] p-4"
            placeholder="Enter the text..."
            value={editorContent}
            onChange={(e) => setEditorContent(e.target.value)}
          />
          {/* Color Selector */}
          <div className='flex ml-[1rem] items-center mt-4 space-x-4'>
            <input
              type='color'
              value={noteColor}
              onChange={(e) => setNoteColor(e.target.value)}
              className='w-10 h-10 p-1 border rounded-full'
            />
            <p>Choose a note color</p>
            {/* Save Button */}
            <button
              onClick={addOrUpdateNotes}
              className='bg-blue-500 ml-[1rem] text-white py-2 px-4 mt-4 rounded-lg shadow-lg hover:bg-blue-600 flex items-center'
            >
              <AiOutlinePlus className="w-4 h-4" />
              {currentNoteIndex !== null ? 'Update Note' : 'Save Note'}
            </button>
          </div>
        </div>
      </div>
  )
}

export default NoteApp