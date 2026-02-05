import ProductCard from "./ProductCard";

function App() {
  return (
    <div className="container">
      <ProductCard
        name="Wireless Headphones"
        price="2999"
        image="https://via.placeholder.com/200"
        inStock={true}
      />
    </div>
  );
}

export default App;
