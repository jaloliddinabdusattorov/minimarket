import "./css/CardItem.css";

export default function CardItem({ item, setCart }) {
  const increment = () => {
    setCart(prev =>
      prev.map(i =>
        i.id === item.id ? { ...i, qty: i.qty + 1 } : i
      )
    );
  };

  const decrement = () => {
    setCart(prev =>
      prev
        .map(i =>
          i.id === item.id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter(i => i.qty > 0)
    );
  };

  const removeItem = () => {
    setCart(prev => prev.filter(i => i.id !== item.id));
  };

  return (
      <div className="cart-item">
      <img src={item.image} alt={item.title} />

      <div className="info">
        <p className="title">{item.title}</p>
        <p className="price">${item.price}</p>
      </div>

      <div className="actions">
        <div className="qty">
          <button onClick={decrement}>−</button>
          <span>{item.qty}</span>
          <button onClick={increment}>+</button>
        </div>
        <button className="remove-btn" onClick={removeItem}>
          O'chirish
        </button>
      </div>
    </div>
  );
}
