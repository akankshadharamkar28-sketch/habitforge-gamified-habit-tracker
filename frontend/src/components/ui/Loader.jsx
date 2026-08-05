const Loader = ({ text = "Loading...", showText = true }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-600 border-t-transparent"></div>

      {showText && <p className="text-sm text-gray-600">{text}</p>}
    </div>
  );
};

export default Loader;