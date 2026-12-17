/**
 * Controlled search input: the parent owns `value` and receives every change.
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <label htmlFor="trip-search" className="text-sm">
        ค้นหาที่เที่ยว
      </label>
      <input
        id="trip-search"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        className="border-b border-gray-300 py-1.5 text-center text-sm outline-none focus:border-primary"
      />
    </div>
  );
}

export default SearchBar;
