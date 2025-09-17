import Nav from "./components/navbar";
import Home from "./components/home";
import Footer from "./components/footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/about";
import Menu from "./components/menu";
import gallery from "./components/gallery";
import eventat from "./components/eventat";
import contact from "./components/contact";
import reservation from "./components/reservation";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" Component={Home}></Route>
        <Route path="/about" Component={About}></Route>
        <Route path="/menu" Component={Menu}></Route>
        <Route path="/gallery" Component={gallery}></Route>
        <Route path="/eventat" Component={eventat}></Route>
        <Route path="/contact" Component={contact}></Route>
        <Route path="/reservation" Component={reservation}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
