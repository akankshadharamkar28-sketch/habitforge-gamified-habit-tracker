const FrequencyFilter = ({
  value,
  onChange,
}) => {
  return (
    <select
      value={value}
      onChange={onChange}
      className="border border-gray-300 rounded-xl px-4 py-3"
    >
      <option value="All">
        All Frequencies
      </option>

      <option value="Daily">
        Daily
      </option>

      <option value="Weekly">
        Weekly
      </option>
    </select>
  );
};

export default FrequencyFilter;