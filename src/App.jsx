import React, { useState } from "react";
import {
  Search,
  User,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Send,
} from "lucide-react";
import image1 from "./assets/image1.jpeg";
import image2 from "./assets/image2.jpeg";
import image3 from "./assets/image3.jpeg";
import image4 from "./assets/image4.jpeg";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const navigationItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Products", id: "products" },
    // { name: "News", id: "news" },
    { name: "Contact", id: "contact" },
  ];

  const modelingImages = [
    {
      id: 1,
      category: "Evening Wear",
      title: "Black Leather Ensemble",
      description: "Premium leather jacket with matching shorts",
      image: image1,
    },
    {
      id: 2,
      category: "Casual Chic",
      title: "Striped Statement",
      description: "Bold striped blazer with metallic pants",
      image: image2,
    },
    {
      id: 3,
      category: "Summer Collection",
      title: "White Elegance",
      description: "Flowing white dress perfect for any occasion",
      image: image3,
    },
    {
      id: 4,
      category: "Street Style",
      title: "Urban Edge",
      description: "Contemporary street fashion with attitude",
      image: image4,
    },
    {
      id: 5,
      category: "Formal Wear",
      title: "Classic Black",
      description: "Timeless black dress for sophisticated events",
      image: image1,
    },
    {
      id: 6,
      category: "Spring Collection",
      title: "Pastel Dreams",
      description: "Soft colors and flowing fabrics",
      image: image2,
    },
    
  ];

  const Header = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <nav className="container mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        <div className="text-2xl font-light tracking-[0.3em] text-white">
          KHUSHI
        </div>

        <div className="hidden md:flex items-center space-x-12">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`text-sm tracking-wider transition-all duration-300 relative group ${
                currentPage === item.id
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.name}
              <span
                className={`absolute bottom-0 left-0 w-full h-px bg-white transform origin-left transition-transform duration-300 ${
                  currentPage === item.id
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              ></span>
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <button className="text-white hover:text-yellow-300 transition-colors">
            <Search size={20} />
          </button>
          <button className="text-white hover:text-yellow-300 transition-colors">
            <User size={20} />
          </button>
         
        </div>
      </nav>
    </header>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Side - Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center space-x-4">
              <div className="flex flex-col space-y-2">
                <span className="text-sm text-gray-400">01</span>
                <div className="w-px h-24 bg-gradient-to-b from-yellow-300 to-transparent"></div>
                <span className="text-sm text-gray-400">03</span>
              </div>

              <div className="flex-1">
                <h1 className="text-6xl lg:text-7xl xl:text-8xl font-light mb-6 leading-tight tracking-tight">
                  Beauty and{" "}
                  <span className="italic font-serif">Simplicity</span>
                </h1>

                <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-8">
                  Discover our curated collections that blend elegance with
                  simplicity, designed to make you feel confident and stylish
                  every day.
                </p>

              <a
  href="https://www.instagram.com/_kkhushiiiii__/?hl=en"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-yellow-300 w-50 text-black px-12 py-4 text-sm tracking-wider hover:bg-yellow-400 transition-all duration-300 flex items-center space-x-3 group"
>
  <span>DM Me</span>
  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
</a>

              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative h-[600px] lg:h-[700px] animate-slide-in-right">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-yellow-300/20 rounded-lg"></div>
            <div className="relative h-full flex items-center justify-center">
              {/* Placeholder for main model image */}
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
                <img
                  src={image1}
                  alt="Hero Model"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Section */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Small gallery image */}
            <div className="relative h-[500px] animate-fade-in">
              <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                <img
                  src={image2}
                  alt="Hero Model"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Text content */}
            <div className="space-y-8">
              <div>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  Unique cloathes and accessories collection that beaty and
                  uniqueness
                </p>

                <div className="flex flex-wrap gap-4">
                  <span className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm transition-colors cursor-pointer">
                    Beauty
                  </span>
                  <span className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm transition-colors cursor-pointer">
                    Clamness
                  </span>
                  <span className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm transition-colors cursor-pointer">
                    Charming
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-6xl lg:text-7xl font-light mb-6 tracking-tight">
              About <span className="italic font-serif">Khushi</span>
            </h1>
            <div className="w-24 h-px bg-yellow-300 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400">
              Where Fashion Meets Cuteness
            </p>
          </div>

          {/* Story Section */}
          <div className="space-y-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-slide-in-left">
                <h2 className="text-3xl font-light">My Story</h2>
                <p className="text-gray-300 leading-relaxed">
                  Me as a Khushi , I believe that fashion is more than just clothing
                  — it's a form of self-expression and a way to celebrate
                  individuality. I am   dedicated to curating
                  beauty that embody elegance, simplicity, and a touch of
                  playfulness.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  My journey began with a simple idea: fashion should be
                  beautiful, simple, and accessible. Today, I continue to
                  deliver on that promise, bringing you the latest trends
                  without compromising on affordability or quality.
                </p>
              </div>
              <div className="h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center animate-slide-in-right">
                    <img
                  src={image3}
                  alt="Hero Model"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            

            {/* Mission Statement */}
            <div className="bg-gradient-to-br from-yellow-300/10 to-purple-500/10 p-12 rounded-lg border border-white/10 mt-20 animate-fade-in">
              <h2 className="text-3xl font-light mb-6 text-center">
                My Mission
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed text-center max-w-2xl mx-auto">
                To empower women through fashion by providing curated
                beauty and simplicity that celebrate individuality, embrace diversity, and
                make style accessible to all. We believe that when you look
                good, you feel good—and that confidence changes everything.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-6xl lg:text-7xl font-light mb-6 tracking-tight">
              Get in <span className="italic font-serif">Touch</span>
            </h1>
            <div className="w-24 h-px bg-yellow-300 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400">We'd love to hear from you</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-6 animate-slide-in-left">
              <div>
                <label className="block text-sm text-gray-400 mb-2 tracking-wider">
                  NAME
                </label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-yellow-300 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2 tracking-wider">
                  EMAIL
                </label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-yellow-300 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2 tracking-wider">
                  PHONE
                </label>
                <input
                  type="tel"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-yellow-300 transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2 tracking-wider">
                  MESSAGE
                </label>
                <textarea
                  rows="6"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-yellow-300 transition-colors resize-none"
                  placeholder="Tell us about your inquiry..."
                ></textarea>
              </div>

              <button className="w-full bg-yellow-300 text-black px-12 py-4 text-sm tracking-wider hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center space-x-3 group">
                <span>SEND MESSAGE</span>
                <Mail
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-in-right">
              <div className="bg-white/5 border border-white/10 rounded-lg p-8">
                <h3 className="text-2xl font-light mb-8">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-300/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-yellow-300" />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">ADDRESS</h4>
                      <p className="text-white">
                         Katni
                        <br />
                        Madhya pradesh , India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-300/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={20} className="text-yellow-300" />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">PHONE</h4>
                      <p className="text-white">+91 6265826505</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-300/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-yellow-300" />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">EMAIL</h4>
                      <p className="text-white">khushiagarwal@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>


              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/_kkhushiiiii__/?hl=en"
                  className="w-12 h-12 bg-white/5 hover:bg-yellow-300/20 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/5 hover:bg-yellow-300/20 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/5 hover:bg-yellow-300/20 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ModelingImagesPage = () => (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h1 className="text-6xl lg:text-7xl font-light mb-6 tracking-tight">
            My <span className="italic font-serif">Collections</span>
          </h1>
          <div className="w-24 h-px bg-yellow-300 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400">
            Discover the latest in fashion photography
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in">
          {[
            "All",
            "Evening Wear",
            "Casual Chic",
            "Summer",
            "Street Style",
            "Formal",
          ].map((filter) => (
            <button
              key={filter}
              className="px-6 py-3 bg-white/5 hover:bg-yellow-300/20 border border-white/10 hover:border-yellow-300/50 rounded-full text-sm transition-all duration-300"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modelingImages.map((image, idx) => (
       <div className="aspect-[3/4] relative overflow-hidden">
  <img
    src={image.image}
    alt={image.title}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
      <span className="text-yellow-300 text-xs tracking-wider mb-2 block">
        {image.category}
      </span>
      <h3 className="text-xl font-light mb-2">{image.title}</h3>
      <p className="text-gray-400 text-sm">{image.description}</p>
    </div>
  </div>
</div>

          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-16 animate-fade-in">
          <button className="px-12 py-4 bg-white/5 hover:bg-yellow-300/20 border border-white/10 hover:border-yellow-300/50 rounded-full text-sm tracking-wider transition-all duration-300">
            LOAD MORE
          </button>
        </div>
      </div>
    </div>
  );

  const ProductsPage = () => (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-light mb-6">Gallery</h1>
          <p className="text-gray-400">Memories of modeling </p>
        </div>
        <ModelingImagesPage />
      </div>
    </div>
  );

 

  const Footer = () => (
    <footer className="bg-black border-t border-white/10 py-12 text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-light tracking-[0.3em] mb-4">KHUSHI AGARWAL</h3>
            <p className="text-gray-400 text-sm">
              Beauty and Simplicity in Every Piece
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-wider mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-wider mb-4">CUSTOMER SERVICE</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-wider mb-4">NEWSLETTER</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe for exclusive offers
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:border-yellow-300"
              />
              <button className="bg-yellow-300 text-black px-4 rounded-r-lg hover:bg-yellow-400 transition-colors">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 Khushi Fashion. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="bg-black min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@200;300;400;500&display=swap');
        
        * {
          font-family: 'Montserrat', sans-serif;
        }
        
        .italic {
          font-family: 'Cormorant', serif;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
      `}</style>

      <Header />

      {currentPage === "home" && <HomePage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "products" && <ProductsPage />}
      {/* {currentPage === "news" && <NewsPage />} */}
      {currentPage === "contact" && <ContactPage />}

      <Footer />
    </div>
  );
};

export default App;
