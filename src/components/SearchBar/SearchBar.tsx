import type { SearchBarProps } from "@/types/UserCard";

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  loading = false,
}: SearchBarProps) {
  return (
    <div className="relative w-full mt-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full rounded-[34px] border border-slate-200 bg-white/95 py-4 pl-14 pr-14 text-base text-slate-700 placeholder-slate-400 shadow-sm shadow-slate-200/50 transition focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
        placeholder={placeholder}
      />

      {loading && (
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-500"></div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
