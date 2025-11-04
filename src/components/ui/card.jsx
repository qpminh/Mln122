export function Card({ children, ...props }) {
  return (
    <div {...props} className="border rounded shadow p-4 bg-white">
      {children}
    </div>
  );
}

export function CardContent({ children, ...props }) {
  return <div {...props} className="p-2" {...props}>{children}</div>;
}
