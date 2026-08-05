const CategoryFilter = ({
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
        All Categories
      </option>

      <option value="Health">
        Health
      </option>

      <option value="Fitness">
        Fitness
      </option>

      <option value="Study">
        Study
      </option>

      <option value="Work">
        Work
      </option>

      <option value="Personal">
        Personal
      </option>

      <option value="Finance">
        Finance
      </option>

      <option value="Mindfulness">
        Mindfulness
      </option>

      <option value="Other">
        Other
      </option>
    </select>
  );
};

export default CategoryFilter;