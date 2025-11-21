import Footer from "./common/Footer"
import Header from "./common/Header"
import Home from "./pages/Home"
import { BrowserRouter, Route, Routes} from "react-router-dom";
import Newsbycategories from "./pages/Newsbycategories";

function App() {


  return (
    <>

    <BrowserRouter>    
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/newsbycategory/:category" element={<Newsbycategories/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>


    </>
  )
}

export default App
