function EmptyState({ message = '아직 내용이 없습니다.', children }) {
  return (
    <div className="state">
      <p>{message}</p>
      {children}
    </div>
  );
}

export default EmptyState;