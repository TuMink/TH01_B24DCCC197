function ProductListDisplay({products, onAddToCart}) {
  return (
    <div>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{listStyleType: "none"}}>
            {p.name} - {p.price}đ
            <button onClick={() => onAddToCart(p)}>Thêm vào giỏ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProductListDisplay;
