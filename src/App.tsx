import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Research from "./pages/Research";
import Software from "./pages/Software";
import Talks from "./pages/Talks";
import Initiatives from "./pages/Initiatives";
import Teaching from "./pages/Teaching";
import Consulting from "./pages/Consulting";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Ebooks from "./pages/Ebooks";
import Collaborate from "./pages/Collaborate";
import Downloads from "./pages/Downloads";
import Shop from "./pages/Shop";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/research" element={<Research />} />
            <Route path="/software" element={<Software />} />
            <Route path="/talks" element={<Talks />} />
            <Route path="/initiatives" element={<Initiatives />} />
            <Route path="/teaching" element={<Teaching />} />
            <Route path="/consulting" element={<Consulting />} />
            <Route path="/news" element={<News />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/ebooks" element={<Ebooks />} />
            <Route path="/collaborate" element={<Collaborate />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
