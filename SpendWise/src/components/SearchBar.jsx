function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search expenses..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
    />
  );
}

export default SearchBar;