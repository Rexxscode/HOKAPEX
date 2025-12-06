export default function Button({ children, variant = 'primary', ...props }) {
  const base = "px-6 py-3 rounded-lg font-medium transition-all";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
    outline: "border border-gray-300 hover:bg-gray-50"
  };
  
  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}