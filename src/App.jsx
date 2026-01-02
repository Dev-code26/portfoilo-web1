
import Webpage from "./Webpages/Webpage.jsx"
import Portfolio from './Webpages/portfolio.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Blog from "./Webpages/Blog.jsx";
import Profiletab from "./Webpages/profiletab.jsx"
import Contact from "./Webpages/Contact.jsx"

function App() {
  return (
    <>

      <BrowserRouter>

        <Routes>
          <Route path="/" element={<Webpage/>} />
          <Route path="/Portfolio" element={<Portfolio/>} />
          <Route path="/blog" element={<Blog/>} />
          <Route path="/profiletab" element={<Profiletab/>} />
          <Route path="/Contact" element={<Contact/>} />

        </Routes>
      </BrowserRouter></>
  )
}

export default App
