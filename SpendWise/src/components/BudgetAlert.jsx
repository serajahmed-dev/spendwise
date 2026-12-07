
import { useExpenses } from "../context/ExpenseContext";

function BudgetAlert() {
  const { totalSpent, budget } = useExpenses();

  if (totalSpent <= budget * 0.8) {
    return null;
  }

  const exceeded = totalSpent > budget;

  return (
    <div
      className={`p-4 rounded-lg text-sm font-medium ${
        exceeded
          ? "bg-red-100 text-red-700"
          : "bg-yellow-100 text-yellow-800"
      }`}
    >
      {exceeded
        ? "Warning! You have exceeded your budget."
        : "You have used more than 80% of your budget."}
    </div>
  );
}

export default BudgetAlert;
