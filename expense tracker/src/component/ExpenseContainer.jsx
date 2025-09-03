import React, { useState, useEffect } from 'react';
import Form from './form';
import { v4 as uid } from 'uuid';
import History from './History';
import BalanceContainer from './BalanceContainer';

function ExpenseContainer() {
  const [expense, setExpense] = useState([]);

  // ✅ GET Expenses
  async function getExpense() {
    try {
      const response = await fetch("https://expensefrontend-oxgm.onrender.com/expenses");
      const data = await response.json();
      setExpense(data);
      console.log("Expenses fetched:", data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  }

  // ✅ POST Expense
  async function addExpense(title, amount) {
    try {
      const response = await fetch("https://expensefrontend-oxgm.onrender.com/expenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, amount }),
      });

      const newExpense = await response.json();
      setExpense([...expense, newExpense]);
      console.log("Expense added:", newExpense);
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  }

  // ✅ DELETE Expense
  async function deleteExpense(id) {
    try {
      await fetch(`https://expensefrontend-oxgm.onrender.com/expenses/${id}`, {
        method: "DELETE",
      });
      setExpense(expense.filter((item) => item._id !== id)); // Use `_id` if MongoDB
      console.log(`Expense ${id} deleted`);
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  }

  // Fetch expenses when component mounts
  useEffect(() => {
    getExpense();
  }, []);

  return (
    <div className="expense-container">
      <BalanceContainer expense={expense} />
      <Form addExpense={addExpense} />
      <History expense={expense} deleteExpense={deleteExpense} />
    </div>
  );
}

export default ExpenseContainer;
