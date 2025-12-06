export default function Section({ children, id, className = "" }) {
  return (
    <section id={id} className={`py-16 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}