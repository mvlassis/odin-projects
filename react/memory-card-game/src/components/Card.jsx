export default function Card({ name, url, onClick }) {
  let upperName = name.charAt(0).toUpperCase() + name.slice(1);
  return (
    <button className="card" onClick={onClick}>
      <h2>{upperName}</h2>
      <img className="cardimg" src={url} alt={name} />
    </button>
  );
}
