export default function Panel({ title, children }) {
  return (
    <section className="panel">
      {title && <h2 className="neo-header">{title}</h2>}
      <div className="body">{children}</div>
    </section>
  );
}