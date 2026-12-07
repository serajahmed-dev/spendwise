
import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext(null);

const initialExpenses = [
  { id: 1, title: "Lunch at College", amount: 120, category: "Food", date: "2026-12-07" },
  { id: 2, title: "Bus Fare", amount: 40, category: "Travel", date: "2026-12-07" },
  { id: 3, title: "JavaScript Book", amount: 650, category: "Books", date: "2026-12-07" },
  { id: 4, title: "Evening Snacks", amount: 80, category: "Food", date: "2026-12-06" },
  { id: 5, title: "Auto Fare", amount: 150, category: "Travel", date: "2026-12-06" },
  { id: 6, title: "Notebook", amount: 90, category: "Books", date: "2026-12-06" },
  { id: 7, title: "Mobile Recharge", amount: 299, category: "Other", date: "2026-12-07" },
  { id: 8, title: "Coffee", amount: 60, category: "Food", date: "2026-12-07" },
];

const loadExpenses = () => {
  try {
    const saved = localStorage.getItem("spendwise_expenses");
    return saved ? JSON.parse(saved) : initialExpenses;
  } catch {
    return initialExpenses;
  }
};

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [budget, setBudget] = useState(5000);

  useEffect(() => {
    localStorage.setItem("spendwise_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newItem = { ...expense, id: Date.now() };
    setExpenses([newItem, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalSpent;

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        budget,
        setBudget,
        totalSpent,
        remaining,
        addExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);

  if (!ctx) {
    throw new Error("useExpenses must be used inside <ExpenseProvider>");
  }

  return ctx;
}
