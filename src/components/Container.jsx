export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-[1100px] px-6 lg:px-20 ${className}`}>
      {children}
    </div>
  );
}
