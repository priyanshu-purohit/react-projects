import { create } from "zustand";

interface expense {
    id: number;
    description: string;
    amount: number; 
};

interface expenseProp {
    expenses: expense[],
    addExpense: (expense: expense) => void,
    removeExpense: (id: number) => void,
};

const useExpenseStore = create<expenseProp>((set) => ({
    expenses: [],
    addExpense: (expense) => {
        set((state) => (
            {expenses: [...state.expenses, expense]}
        ));
    },
    removeExpense: (id: number) => {
        set((state) => (
            {expenses: state.expenses.filter((expense) => expense.id !== id)}
        ));
    },
}));


export default useExpenseStore;