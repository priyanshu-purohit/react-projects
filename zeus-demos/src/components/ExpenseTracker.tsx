import { useState } from "react";
import useExpenseStore from "../expenseStore"

const ExpenseTracker = () => {

  const { expenses, addExpense, removeExpense } = useExpenseStore();

  const [expenseInfo, setExpenseInfo] = useState({
    description: '',
    amount: '',
  });

  const handleSetInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpenseInfo((prev) => (
      { ...prev, [e.target.name]: e.target.value }
    ))
  };

  const handleAddExpense = () => {
    addExpense({
      id: Date.now(),
      description: expenseInfo.description,
      amount: Number(expenseInfo.amount),
    });
  }; 


  return (
    <div className="bg-blue-100 h-screen flex items-center justify-center">
      <div className="bg-white rounded shadow-lg p-8 flex flex-col items-center space-y-8">
        <h3 className="font-bold text-4xl text-violet-700">Expense Tracker</h3>
        <div className="w-full space-y-4">
          <input
            onChange={handleSetInput}
            className="w-full p-2 rounded border border-violet-300"
            type="text"
            placeholder="Expense Description"
            name="description"
          />
          <input
            onChange={handleSetInput}
            className="w-full p-2 rounded border border-violet-300"
            type="number"
            placeholder="Amount"
            name="amount"
          />
          <button
            onClick={handleAddExpense}
            className="w-full bg-violet-700 p-2 text-white rounded-lg"
          >
            Add Expense
          </button>
        </div>


        <ul className="w-full flex flex-col gap-y-1">
          {expenses.map((expense) => (
            <div
              className="bg-violet-300 rounded p-4 flex items-center justify-between"
              key={expense.id}
            >   <p>
                <strong>{expense.description}: </strong> {expense.amount.toFixed(2)}
              </p>

              <button
                onClick={() => removeExpense(expense.id)}
                className="self-end bg-red-500 p-1 px-3 rounded text-white">
                Delete
              </button>
            </div>
          ))}
        </ul>
        <div className="text-3xl text-violet-700 font-semibold">
          Total Expenses: ${
            expenses.map((expense) => expense.amount).reduce((accumulator, currentValue) =>
          accumulator + currentValue,
          0).toFixed(2)
          }
        </div>
      </div>
    </div>
  )
}

export default ExpenseTracker