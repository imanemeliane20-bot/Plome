import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./Home/Hero"
import Services from "./Services/Services"
import Footer from "./components/Footer"
import Portfolio from "./Portfolio/Portfolio"
import Contact from "./Contact/Contact"
import Blog from "./Blog/Blog"
import BlogPost from "./Blog/BlogPosts"

const App = () => {
  return (
    <main className="relative isolate min-h-screen bg-bg text-primary overflow-hidden selection:bg-accent selection:text-greeny">
         <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto hidden h-190 w-full max-w-[1600px] lg:block">

        {/* Vertical lines */}
        <div className="absolute left-[12.4%] top-12 h-[65%] w-0.5 bg-white/30" />
        <div className="absolute left-[37%] top-2 h-[70%] w-0.5 bg-white/30" />
        {/* Horizontal lines */}
        <div className="absolute left-[4%] top-[8%] h-0.5 w-[95%] bg-white/30" />
        <div className="absolute left-[10%] top-[69%] h-0.5 w-[30%] bg-white/30" />


      </div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>
      <Footer />
    </main>
  )
}

export default App