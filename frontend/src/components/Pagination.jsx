const Pagination = ({ total, perPage, current, onPageChange }) => {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;
  const arr = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        Prev
      </button>
      {arr.map((p) => (
        <button
          key={p}
          className={current === p ? "active" : ""}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        disabled={current === pages}
        onClick={() => onPageChange(current + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
