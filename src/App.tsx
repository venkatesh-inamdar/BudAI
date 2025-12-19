import About from "./components/About";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Products from "./components/Products";

function App() {
  return (
    <div className="w-full h-screen flex flex-col">
      {/* Fixed Header */}
      <Header />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-scroll">
        <Home />
        <About />
        <Products />
        <Footer />
      </div>
    </div>
  );
}

export default App;
