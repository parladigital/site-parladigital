import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { BackToTop } from "./components/BackToTop";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import InboundMarketing from "./pages/InboundMarketing";
import OutboundMarketing from "./pages/OutboundMarketing";
import TrafegoPago from "./pages/TrafegoPago";
import UraChatbot from "./pages/UraChatbot";
import SitesSeo from "./pages/SitesSeo";
import FrontendsIot from "./pages/FrontendsIot";
import DesignCriativo from "./pages/DesignCriativo";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Login from "./pages/admin/Login";
import BlogAdmin from "./pages/admin/BlogAdmin";
import BlogEditor from "./pages/admin/BlogEditor";
import NotFound from "./pages/NotFound";

// Design service pages
import WebsiteBanners from "./pages/design/WebsiteBanners";
import ThumbnailDesigns from "./pages/design/ThumbnailDesigns";
import SocialMediaPosts from "./pages/design/SocialMediaPosts";
import SocialMediaReels from "./pages/design/SocialMediaReels";
import SocialMediaAds from "./pages/design/SocialMediaAds";
import FacebookAds from "./pages/design/FacebookAds";
import Carousel from "./pages/design/Carousel";
import VideoEditing from "./pages/design/VideoEditing";
import ReelEditing from "./pages/design/ReelEditing";
import MotionGraphics from "./pages/design/MotionGraphics";
import LogoDesign from "./pages/design/LogoDesign";
import TagSlogan from "./pages/design/TagSlogan";
import Infographics from "./pages/design/Infographics";
import Illustrations from "./pages/design/Illustrations";
import BookCoverDesign from "./pages/design/BookCoverDesign";
import AiDesigns from "./pages/design/AiDesigns";
import Flyers from "./pages/design/Flyers";
import Catalogue from "./pages/design/Catalogue";
import PrintingLabelWork from "./pages/design/PrintingLabelWork";
import PrintingGiftingWork from "./pages/design/PrintingGiftingWork";
import CustomizedTshirts from "./pages/design/CustomizedTshirts";
import CoffeeMugs from "./pages/design/CoffeeMugs";
import SipperBottles from "./pages/design/SipperBottles";
import PackagingDesigns from "./pages/design/PackagingDesigns";
import OldBanners from "./pages/design/OldBanners";
import WhiskyGlasses from "./pages/design/WhiskyGlasses";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <LanguageProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/sobre" element={<Sobre />} />
                  <Route path="/contato" element={<Contato />} />
                  
                  {/* Services */}
                  <Route path="/servicos/inbound-marketing" element={<InboundMarketing />} />
                  <Route path="/servicos/outbound-marketing" element={<OutboundMarketing />} />
                  <Route path="/servicos/trafego-pago" element={<TrafegoPago />} />
                  <Route path="/servicos/ura-chatbot" element={<UraChatbot />} />
                  <Route path="/servicos/sites-seo" element={<SitesSeo />} />
                  <Route path="/servicos/frontends-iot" element={<FrontendsIot />} />
                  <Route path="/servicos/design-criativo" element={<DesignCriativo />} />
                  
                  {/* Design Services */}
                  <Route path="/design/website-banners" element={<WebsiteBanners />} />
                  <Route path="/design/thumbnail-designs" element={<ThumbnailDesigns />} />
                  <Route path="/design/social-media-posts" element={<SocialMediaPosts />} />
                  <Route path="/design/social-media-reels" element={<SocialMediaReels />} />
                  <Route path="/design/social-media-ads" element={<SocialMediaAds />} />
                  <Route path="/design/facebook-ads" element={<FacebookAds />} />
                  <Route path="/design/carousel" element={<Carousel />} />
                  <Route path="/design/video-editing" element={<VideoEditing />} />
                  <Route path="/design/reel-editing" element={<ReelEditing />} />
                  <Route path="/design/motion-graphics" element={<MotionGraphics />} />
                  <Route path="/design/logo-design" element={<LogoDesign />} />
                  <Route path="/design/tag-slogan" element={<TagSlogan />} />
                  <Route path="/design/infographics" element={<Infographics />} />
                  <Route path="/design/illustrations" element={<Illustrations />} />
                  <Route path="/design/book-cover-design" element={<BookCoverDesign />} />
                  <Route path="/design/ai-designs" element={<AiDesigns />} />
                  <Route path="/design/flyers" element={<Flyers />} />
                  <Route path="/design/catalogue" element={<Catalogue />} />
                  <Route path="/design/printing-label-work" element={<PrintingLabelWork />} />
                  <Route path="/design/printing-gifting-work" element={<PrintingGiftingWork />} />
                  <Route path="/design/customized-tshirts" element={<CustomizedTshirts />} />
                  <Route path="/design/coffee-mugs" element={<CoffeeMugs />} />
                  <Route path="/design/sipper-bottles" element={<SipperBottles />} />
                  <Route path="/design/packaging-designs" element={<PackagingDesigns />} />
                  <Route path="/design/old-banners" element={<OldBanners />} />
                  <Route path="/design/whisky-glasses" element={<WhiskyGlasses />} />
                  
                  {/* Blog */}
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  
                  {/* Admin */}
                  <Route path="/admin/login" element={<Login />} />
                  <Route path="/admin/blog" element={<ProtectedRoute><BlogAdmin /></ProtectedRoute>} />
                  <Route path="/admin/blog/new" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
                  <Route path="/admin/blog/edit/:id" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
                  
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
              <WhatsAppButton />
              <BackToTop />
            </div>
          </BrowserRouter>
        </LanguageProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
