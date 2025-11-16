export default function Card({ price, text, title, img }) {
  return (
    <div>
      <img src={img}></img>
      <h1>{title}</h1>
      <p>{text}</p>
      <div className="price">{price}</div>
      <button>Купить</button>
    </div>
  );
}
