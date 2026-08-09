import { useState, useEffect } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

const HabitForm = ({
  onSubmit,
  initialData,
  loading,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Health",
    icon: "💪",
    color: "#8B5CF6",
    frequency: "Daily",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);

    if (!initialData) {
      setFormData({
        title: "",
        description: "",
        category: "Health",
        icon: "💪",
        color: "#8B5CF6",
        frequency: "Daily",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-4 sm:p-6 space-y-4"
    >
      <h2 className="text-xl font-bold">
        {initialData ? "Edit Habit" : "Add New Habit"}
      </h2>

      <Input
        label="Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <Input
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <div>
        <label className="block mb-2 font-medium">
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        >
          <option>Health</option>
          <option>Fitness</option>
          <option>Study</option>
          <option>Work</option>
          <option>Personal</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Icon"
          name="icon"
          value={formData.icon}
          onChange={handleChange}
        />

        <Input
          label="Color"
          type="color"
          name="color"
          value={formData.color}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Frequency
        </label>

        <select
          name="frequency"
          value={formData.frequency}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        >
          <option>Daily</option>
          <option>Weekly</option>
        </select>
      </div>

      <Button
        type="submit"
        loading={loading}
      >
        {initialData ? "Update Habit" : "Create Habit"}
      </Button>
    </form>
  );
};

export default HabitForm;