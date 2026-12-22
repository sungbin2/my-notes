function Loading({ message = '불러오는 중입니다...' }) {
  return <p className="state" role="status">{message}</p>;
}

export default Loading;