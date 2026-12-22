import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      <h1>나의 학습 노트</h1>
      <p>배운 내용을 기록하는 곳입니다.</p>
      <Link to="/items">노트 보러 가기</Link>
    </>
  );
}

export default HomePage;