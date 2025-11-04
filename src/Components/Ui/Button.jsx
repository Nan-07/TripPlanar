

export const Button = ({ children, className = '', ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium ${className}`}
    {...props}
  >
    {children}
  </button>
);
