import { useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';


import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import Loading from '../components/Loading';
import { useItemDetail } from '../hooks/useItemDetail';
import { deleteItem } from '../lib/itemsApi';
// ItemEditPage.jsx, ItemDetailPage.jsx

function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotice } = useOutletContext();
  const { item, loading, error, reload } = useItemDetail(id);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('이 노트를 삭제할까요?')) return;

    setDeleting(true);
    try {
      await deleteItem(id);
      navigate('/items');
    } catch (error) {
      console.error(error);
      alert('삭제하지 못했습니다.');
      setDeleting(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={reload} />;
  if (!item) {
    return (
      <EmptyState message="없는 노트입니다.">
        <Link to="/items">목록으로 가기</Link>
      </EmptyState>
    );
  }

  return (
    <article>
      <p className="card-label">{item.category}</p>
      <h1>{item.title}</h1>
      <p>{new Date(item.created_at).toLocaleString('ko-KR')}</p>
      <p className="note-content">{item.content}</p>
      <div className="btn-row">
        <Button onClick={() => navigate(`/items/${id}/edit`)}>수정하기</Button>
        <Button variant="outline" onClick={handleDelete} disabled={deleting}>
          {deleting ? '삭제 중...' : '삭제하기'}
        </Button>
      </div>
    </article>
  );
}

export default ItemDetailPage;