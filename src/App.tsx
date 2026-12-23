import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Sporepedia from "./pages/Sporepedia.tsx";
import CreationDetail from "./pages/CreationDetail.tsx";
import Mods from "./pages/Mods.tsx";
import Publish from "./pages/Publish.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import Contact from "./pages/Contact.jsx";
import Account from "./pages/Account.jsx";
import Creations from "./pages/Creations.tsx";
import Pricing from "./pages/Pricing.jsx";
import Blog from "./pages/Blog.jsx";
import { SpeedInsights } from "@vercel/speed-insights/next"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sporepedia" element={<Sporepedia />} />
          <Route path="sporepedia/creations/:id" element={<CreationDetail />} />
          <Route path="mods" element={<Mods />} />
          <Route path="publish" element={<Publish />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Account />} />
          <Route path="creations" element={<Creations />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="blog" element={<Blog />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
