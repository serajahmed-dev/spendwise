
import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ExpenseForm from "../components/ExpenseForm";
import BudgetAlert from "../components/BudgetAlert";
import SearchBar from "../components/SearchBar";

const categories = ["All", "Food", "Travel", "Books", "Other"];

function DashboardPage() {
  const {
    expenses,
    budget,
    totalSpent,
    remaining,
    deleteExpense,
    setBudget,
  } = useExpenses();

  const [filter, setFilter] = useState("All");
  const [newBudget, setNewBudget] = useState("");
  const [search, setSearch] = useState("");

  // Filter expenses by category and search text
  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory =
      filter === "All" || expense.category === filter;

    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Monthly Budget" value={`₹${budget}`} />
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent}`}
          color="text-indigo-600"
        />
        <StatCard
          title="Remaining"
          value={`₹${remaining}`}
          color={remaining < 500 ? "text-red-600" : "text-emerald-600"}
        />
        <StatCard title="Total Entries" value={expenses.length} />
      </div>

      {/* Budget Alert */}
      <BudgetAlert />

      {/* Add Expense Form */}
      <ExpenseForm />

      {/* Update Monthly Budget */}
      <div className="bg-white p-4 rounded-xl border space-y-3">
        <h2 className="font-semibold">Update Monthly Budget</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (Number(newBudget) > 0) {
              setBudget(Number(newBudget));
              setNewBudget("");
            }
          }}
          className="flex gap-2"
        >
          <input
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(e.target.value)}
            placeholder="Enter new budget"
            className="border rounded-lg px-3 py-2 flex-1"
          />

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Update
          </button>
        </form>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded-full text-sm cursor-pointer ${
              filter === cat
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 border border-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Expense List */}
      {filteredExpenses.length === 0 ? (
        <EmptyState
          title="No expenses here"
          message="Add a new expense or change your search or category filter."
        />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {filteredExpenses.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <p className="font-medium text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>

              <div className="flex items-center gap-3">
                <Badge label={item.category} />

                <span className="font-semibold text-gray-900 w-16 text-right">
                  ₹{item.amount}
                </span>

                <Button
                  variant="danger"
                  onClick={() => deleteExpense(item.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
