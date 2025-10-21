import { create } from "zustand";


interface List {
    name: string;
    emoji: string;
};

interface Workspace {
    name: string;
    emoji: string;
};

interface Todo {
    text: string;
    list: string;
    workspace: string;
};


interface AppState {
  lists: List[];
  workspaces: Workspace[];
  todos: Todo[];


  editIndex: number | null;
  editText: string;
  dropdownIndex: number | null;
  isListModalOpen: boolean;
  isWorkspaceModalOpen: boolean;
  selectedList: string;
  selectedWorkspace: string;
  todoText: string;
  modalName: string;
  modalEmoji: string;
  modalType: "List" | "Workspace" | null;


  addList: (name: string, emoji: string) => void;
  addWorkspace: (name: string, emoji: string) => void;
  addTodo: (todo: Todo) => void;
  updateTodo: (index: number, updatedTodo: Todo) => void;
  deleteTodo: (index: number) => void;
  handleEdit: (index: number) => void;
  handleUpdate: (index: number) => void;


  handleDropdownClick: (index: number) => void;
  setEditText: (text: string) => void;
  setEditIndex: (index: number | null) => void;
  openListModal: () => void;
  closeListModal: () => void;
  openWorkspaceModal: () => void;
  closeWorkspaceModal: () => void;
  setSelectedList: (list: string) => void;
  setSelectedWorkspace: (workspace: string) => void;
  setTodoText: (text: string) => void;


  handleAddTodo: () => void;


  setModalName: (name: string) => void;
  setModalEmoji: (emoji: string) => void;
  setModalType: (type: "List" | "Workspace") => void;
  handleSaveModal: () => void;
};


export const useTasklistStore = create<AppState>((set) => ({
    lists: [],
    workspaces: [],
    todos: [],


    editIndex: null,
    editText: "",
    dropdownIndex: null,
    isListModalOpen: false,
    isWorkspaceModalOpen: false,
    selectedList: "",
    selectedWorkspace: "",
    todoText: "",
    modalName: "",
    modalEmoji: "",
    modalType: null,



    addList: (name, emoji) => set((state) => (
        {lists: [...state.lists, { name, emoji }]}
    )),
    addWorkspace: (name, emoji) => set((state) => (
        {workspaces: [...state.workspaces, { name, emoji }]}
    )),
    addTodo: (todo) => set((state) => (
        {todos: [...state.todos, todo]}
    )),
    updateTodo: (index, updatedTodo) => set((state) => {
        const newTodo = [...state.todos];
        newTodo[index] = updatedTodo;
        return {
            todos: newTodo,
        }
    }),
    deleteTodo: (index) => set((state) => (
        {todos: state.todos.filter((_, i) => i !== index)}
    )),



    handleEdit: (index) => set((state) => (
        {
            editIndex: index,
            editText: state.todos[index].text,
            dropdownIndex: null,
        }
    )),
    handleUpdate: (index) => set((state) => (
        {
            todos: state.todos.map((todo, i) => i === index ? {...todo, text: state.editText} : todo),
            editIndex: null,
            editText: "",
            dropdownIndex: null,
        }
    )),




    handleDropdownClick: (index) => set({ dropdownIndex: index }),
    setEditText: (text) => set({ editText: text }),
    setEditIndex: (index) => set({ editIndex: index }),
    openListModal: () => set({ isListModalOpen: true, modalType: "List" }),
    closeListModal: () => set({ isListModalOpen: false }),
    openWorkspaceModal: () => set({ isWorkspaceModalOpen: true, modalType: "Workspace" }),
    closeWorkspaceModal: () => set({ isWorkspaceModalOpen: false }),
    setSelectedList: (list) => set({ selectedList: list }),
    setSelectedWorkspace: (workspace) => set({ selectedWorkspace: workspace }),
    setTodoText: (text) => set({ todoText: text }),


    handleAddTodo: () => set((state) => {
        const { todoText, selectedList, selectedWorkspace } = state;

        if( todoText === "" ) {
            alert("Todo can not be empty");
            return state;
        }

        const newTodo = {
            text: todoText,
            list: selectedList,
            workspace: selectedWorkspace,
        };

        return {
            todos:[...state.todos, newTodo],
            todoText: "",
            selectedList: "",
            selectedWorkspace: "",
        }
         
    }),

    setModalName: (name) => set({ modalName: name }),
    setModalEmoji: (emoji) => set({ modalEmoji: emoji }),
    setModalType: (type) => set({ modalType: type }),
    handleSaveModal: () => set((state) => {
        if ( state.modalType === "List" ) {
            state.addList(state.modalName, state.modalEmoji);
        }
        else if ( state.modalType === "Workspace" ) {
            state.addWorkspace(state.modalName, state.modalEmoji)
        }
            return {
                modalName: "",
                modalEmoji: "",
                modalType: null,
                isListModalOpen: false,
                isWorkspaceModalOpen: false,
            }
        
    }),



}));