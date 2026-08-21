import Hero from "./components/Hero";
import Hotel from "./components/Hotel";
import Suites from "./components/Suites";
import Experience from "./components/Experience";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import "./App.css";





function App() {
  return (
    <main>
      <Hero />
       <Hotel />
          <Suites/>
           <Experience/>
                  <Gallery/>
                     <Booking/>
                       <Footer/>
</main>
  );
}

export default App;