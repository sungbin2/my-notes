import { useNavigate, useOutletContext } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../lib/itemsApi';


function ItemNewPage() {
  const navigate = useNavigate();
  const { showNotice } = useOutletContext();

  const handleCreate = async (values) => {
    const item = await createItem(values);
    navigate(`/items/${item.id}`);
  };

  return (
    <>
      <h1>새 노트 쓰기</h1>
      <ItemForm submitText="등록" onSubmit={handleCreate} />
    </>
  );
}

export default ItemNewPage;