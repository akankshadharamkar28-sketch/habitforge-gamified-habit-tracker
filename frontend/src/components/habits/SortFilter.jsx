const SortFilter = ({
  value,
  onChange,
}) => {
  return (
    <select
      value={value}
      onChange={onChange}
      className="border border-gray-300 rounded-xl px-4 py-3"
    >
      <option value="newest">
        Newest First
      </option>

      <option value="oldest">
        Oldest First
      </option>
    </select>
  );
};

export default SortFilter;