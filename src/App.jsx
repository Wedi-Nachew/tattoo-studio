import Artists from "./pages/Artists";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ArtistPortfolio from "./pages/ArtistPortfolio";
const App = () => {
    return (
        <div>
            <Header />
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/artists" element={<Artists />} />
                <Route path="/artists/:id" element={<ArtistPortfolio />} />
            </Routes>
            <Footer />
        </div>
    );
};

export default App;
