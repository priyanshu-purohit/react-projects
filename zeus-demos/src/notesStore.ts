import { create } from "zustand";


interface Note {
    text: string;
    color: string;
};

interface NotesState {
    notes: Note[];
    search: string;
    editorContent: string;
    noteColor: string;
    currentNoteIndex: number | null;


    setNotes: (updatedNotes: Note[]) => void;
    setSearch: (searchValue: string) => void;
    setEditorContent: (content: string) => void;
    setNoteColor: (color: string) => void;
    setCurrentNoteIndex: (inidex: number | null) => void;


    addOrUpdateNotes: () => void;
    selectNote: (index: number) => void;
};




const useNotesStore = create<NotesState>((set) => ({
    notes: [],

    search: "",
    editorContent: "",
    noteColor: "#ffffff",
    currentNoteIndex: null,


    setNotes: (updatedNotes) => set((
        { notes: updatedNotes }
    )),
    setSearch: (searchValue) => set((
        { search: searchValue }
    )),
    setEditorContent: (content) => set((
        { editorContent: content }
    )),
    setNoteColor: (color) => set((
        { noteColor: color }
    )),
    setCurrentNoteIndex: (index) => set((
        { currentNoteIndex: index }
    )),



    addOrUpdateNotes: () => set((state) => {
        const { editorContent, noteColor, currentNoteIndex, notes } = state;

        if (editorContent.trim()) {
            if (currentNoteIndex !== null) {
                const updatedNotes = [...notes];

                updatedNotes[currentNoteIndex] = {
                    text: editorContent,
                    color: noteColor,
                };

                return {
                    notes: updatedNotes,
                    editorContent: "",
                    noteColor: "#ffffff",
                    currentNoteIndex: null,
                }
            }
            else {

                const toAddNote = [...notes, {
                    text: editorContent,
                    color: noteColor,
                }];



                return {
                    notes: toAddNote,
                    editorContent: "",
                    noteColor: "#ffffff",   //#ffffff
                    currentNoteIndex: null,
                };
            }
        }
        return {
            notes: notes,
            editorContent: "",
            noteColor: "#ffffff",
            currentNoteIndex: null,
        };
    }),

    selectNote: (index) => set((state) => (
        {
            currentNoteIndex: index,
            editorContent: state.notes[index].text,
            noteColor: state.notes[index].color,
        }
    ))

}))


export default useNotesStore;