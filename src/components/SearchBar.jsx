import { useState } from "react";
import { debounce } from "../utils/debounce";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const debouncedSearch = debounce(onSearch, 300);

  return (
    <input
      className="w-full p-3 border rounded-lg mb-4"
      placeholder="Search jobs..."
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        debouncedSearch(e.target.value);
      }}
    />
  );
}