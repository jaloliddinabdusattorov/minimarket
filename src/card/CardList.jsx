import CardItem from "./CardItem";
import "./css/CardList.css";
export default function CartList({ cart, setCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="cart">
      <h2>Cards</h2>
      <div className="items">
        {cart.map(item => (
          <CardItem
            key={item.id}
            item={item}
            setCart={setCart}
          />
        ))}
      </div> 

      {cart.length === 0 && (
        <p className="empty">Savat bo‘sh</p>
      )}
      <p className="summary">
        {cart.length} ta mahsulot
      </p>
      <div className="total-price">
        Jami: ${total.toFixed(2)}
      </div>
      {cart.length > 0 && (
        <button className="clear-btn" onClick={clearCart}>
          Clear cart
        </button>
      )}

    </div>
  );
}
