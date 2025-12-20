import About from "./components/About";
import BudAIWorld from "./components/BudAIWorld";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Products from "./components/Products";
import Talks from "./components/Talks";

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
        <BudAIWorld />
        <Talks />
        <Footer />
      </div>
    </div>
  );
}

export default App;
