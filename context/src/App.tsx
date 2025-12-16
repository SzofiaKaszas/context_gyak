import { Header } from "./Header";
import { ProductList } from "./ProductList";

function App() {
  return (
    <>
      <Header />
      <div className="container">
        <ProductList />
      </div>
    </>
  );
}

export default App;
