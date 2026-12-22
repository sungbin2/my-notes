import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';

import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import ItemForm from '../components/ItemForm';
import Loading from '../components/Loading';
import { useItemDetail } from '../hooks/useItemDetail';
import { updateItem } from '../lib/itemsApi';
// ItemEditPage.jsx, ItemDetailPage.jsx

function ItemEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotice } = useOutletContext();
  const { item, loading, error, reload } = useItemDetail(id);

  const handleUpdate = async (values) => {
    await updateItem(id, values);
    navigate(`/items/${id}`);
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

  const initialValues = {
    title: item.title,
    category: item.category,
    content: item.content,
  };

  return (
    <>
      <h1>노트 수정</h1>
      <ItemForm initialValues={initialValues} submitText="수정" onSubmit={handleUpdate} />
    </>
  );
}

export default ItemEditPage;