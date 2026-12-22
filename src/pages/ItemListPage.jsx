import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import ItemList from '../components/ItemList';
import Loading from '../components/Loading';
import { useItems } from '../hooks/useItems';

function ItemListPage() {
  const { items, loading, error, reload } = useItems();
  const [category, setCategory] = useState('전체');

  // 노트에 쓰인 분류를 중복 없이 모으기
  const categories = ['전체', ...new Set(items.map((item) => item.category))];
  const visibleItems =
    category === '전체' ? items : items.filter((item) => item.category === category);

  const renderContent = () => {
    if (loading) return <Loading />;
    if (error) return <ErrorState onRetry={reload} />;
    if (items.length === 0) {
      return (
        <EmptyState message="아직 노트가 없습니다.">
          <Link to="/items/new">첫 노트 쓰기</Link>
        </EmptyState>
      );
    }
    return (
      <>
        <p className="btn-row">
          {categories.map((name) => (
            <Button
              key={name}
              variant={name === category ? 'primary' : 'outline'}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </Button>
          ))}
        </p>
        <p>{visibleItems.length}개</p>
        <ItemList items={visibleItems} />
      </>
    );
  };

  return (
    <>
      <h1>노트 목록</h1>
      {renderContent()}
    </>
  );
}

export default ItemListPage;