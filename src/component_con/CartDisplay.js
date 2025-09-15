const CartDisplay = ({cart}) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  let cartContent;
  if (cart.length === 0) {
    cartContent = <p>Tổng: 0đ</p>;
  } else {
    cartContent = (
      <div>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - {item.price}đ
            </li>
          ))}
        </ul>
        <p>Tổng: {total}đ</p>
      </div>
    );
  }

  return (
    <div>
      <h3>Giỏ hàng</h3>
      {cartContent}
    </div>
  );
}

export default CartDisplay;
