import Loader from "./Loader";

const Button = ({
  children,
  type = "button",
  onClick,
  loading = false,
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
    >
      {loading ? <Loader showText={false} /> : children}
    </button>
  );
};

export default Button;