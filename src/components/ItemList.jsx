import Card from './Card';

function ItemList({ items }) {
  return (
    <div className="item-list">
      {items.map((item) => (
        <Card
          key={item.id}
          to={`/items/${item.id}`}
          title={item.title}
          label={item.category}
        />
      ))}
    </div>
  );
}

export default ItemList;