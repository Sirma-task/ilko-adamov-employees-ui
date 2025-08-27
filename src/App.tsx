import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Workspace from "./components/workspace/Workspace";

function App() {
  return (
    <div className="background">
      <div className="wrapper">
        <Header />
        <Workspace />
        <Footer />
      </div>
    </div>
  );
}

export default App;
