
// import React from "react";
// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      
//       {/* Hero Section */}
//       <section className="pt-32 pb-20 px-6 relative overflow-hidden">
//         {/* Floating Decorative Elements */}
//         <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"></div>
        
//         <div className="container mx-auto relative z-10">
          
//           {/* Main Heading */}
//           <div className="text-center mb-16">
//             <div className="inline-block mb-4">
//               <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
//                 🌟 Helping People Find Safety
//               </span>
//             </div>
            
//             <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-gray-900 mb-6 leading-none tracking-tight">
//               Shelter
//               <span className="relative inline-block ml-4">
//                 Souls
//                 <span className="absolute -top-3 -right-3 w-6 h-6 bg-pink-500 rounded-full"></span>
//                 <span className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-500 rounded-full"></span>
//               </span>
//             </h1>
            
//             <div className="flex items-center justify-center gap-6 mb-8">
//               <div className="h-1 w-20 bg-gray-900 rounded"></div>
//               <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
//                 Find Safe Haven
//               </h2>
//               <div className="h-1 w-20 bg-gray-900 rounded"></div>
//             </div>
            
//             <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
//               Connecting people in need with nearby shelters, support services, and compassionate care 💙
//             </p>
            
//             {/* Color Indicators */}
//             <div className="flex justify-center gap-3 mb-12">
//               <span className="w-8 h-8 bg-blue-600 rounded-full shadow-lg"></span>
//               <span className="w-8 h-8 bg-pink-500 rounded-full shadow-lg"></span>
//               <span className="w-8 h-8 bg-gray-900 rounded-full shadow-lg"></span>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-wrap justify-center gap-4 mb-16">
//               <Link 
//                 to="/shelter-finder"
//                 className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
//               >
//                 🔍 Find Shelter Now
//               </Link>
//               <Link 
//                 to="/about"
//                 className="px-8 py-4 bg-white text-gray-800 rounded-full text-lg font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-gray-200"
//               >
//                 Learn More
//               </Link>
//             </div>
//           </div>

//           {/* Image Grid - Like Reference Design */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            
//             {/* Left Image Card */}
//             <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[500px]">
//               <img 
//                 src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=1000&fit=crop" 
//                 alt="People helping each other"
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
//               <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
//                 <h3 className="text-4xl font-bold mb-3">Find Safety</h3>
//                 <p className="text-lg text-gray-200 mb-4">Discover verified shelters in your area instantly</p>
//                 <div className="flex gap-2">
//                   <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
//                   <span className="w-3 h-3 bg-pink-500 rounded-full"></span>
//                 </div>
//               </div>
//             </div>

//             {/* Right Image Card */}
//             <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[500px]">
//               <img 
//                 src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=1000&fit=crop" 
//                 alt="Happy people"
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
//               <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
//                 <h3 className="text-4xl font-bold mb-3">Get Support</h3>
//                 <p className="text-lg text-gray-200 mb-4">Access resources and compassionate care 24/7</p>
//                 <div className="flex gap-2">
//                   <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
//                   <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 px-6 bg-white">
//         <div className="container mx-auto max-w-7xl">
//           <div className="text-center mb-16">
//             <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
//               How We Help
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Our platform connects you with safe, verified shelters and support services
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
//             {/* Feature Card 1 */}
//             <div className="group p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//               <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
//                 📍
//               </div>
//               <h3 className="text-2xl font-bold mb-4 text-gray-900">Find Nearby Shelters</h3>
//               <p className="text-gray-600 text-lg leading-relaxed">
//                 Use our smart location-based search to find shelters closest to you with real-time availability
//               </p>
//             </div>

//             {/* Feature Card 2 */}
//             <div className="group p-8 rounded-3xl bg-gradient-to-br from-pink-50 to-rose-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//               <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-rose-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
//                 🤝
//               </div>
//               <h3 className="text-2xl font-bold mb-4 text-gray-900">Get Instant Help</h3>
//               <p className="text-gray-600 text-lg leading-relaxed">
//                 Access support services, emergency contacts, and resources you need immediately
//               </p>
//             </div>

//             {/* Feature Card 3 */}
//             <div className="group p-8 rounded-3xl bg-gradient-to-br from-yellow-50 to-orange-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//               <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
//                 🛡️
//               </div>
//               <h3 className="text-2xl font-bold mb-4 text-gray-900">Verified & Safe</h3>
//               <p className="text-gray-600 text-lg leading-relaxed">
//                 All shelters are verified for safety, security, and quality of care standards
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
//         <div className="container mx-auto max-w-6xl">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
//             <div className="p-6">
//               <div className="text-5xl font-black mb-2">500+</div>
//               <div className="text-lg text-blue-100">Verified Shelters</div>
//             </div>
//             <div className="p-6">
//               <div className="text-5xl font-black mb-2">24/7</div>
//               <div className="text-lg text-blue-100">Support Available</div>
//             </div>
//             <div className="p-6">
//               <div className="text-5xl font-black mb-2">10K+</div>
//               <div className="text-lg text-blue-100">People Helped</div>
//             </div>
//             <div className="p-6">
//               <div className="text-5xl font-black mb-2">50+</div>
//               <div className="text-lg text-blue-100">Partner Organizations</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-24 px-6 bg-gray-50">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
//             Need Help Right Now?
//           </h2>
//           <p className="text-xl text-gray-600 mb-10">
//             Don't wait. Find a safe shelter near you in seconds.
//           </p>
//           <Link 
//             to="/shelter-finder"
//             className="inline-block px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
//           >
//             Find Shelter Now →
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white">
      {/* Hero Section */}
      <section className="pt-36 pb-24 px-4 md:px-8 relative overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute top-32 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse z-0"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse z-0"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block mb-5 px-4 py-2 bg-blue-600/30 text-blue-300 rounded-full text-base font-bold tracking-wide shadow">
              🌟 Helping People Find Safety
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-7 leading-none tracking-tight drop-shadow-lg">
              Shelter{" "}
              <span className="relative inline-block ml-4">
                Souls
                <span className="absolute -top-3 -right-3 w-8 h-8 bg-pink-500 rounded-full opacity-80 animate-pulse"></span>
                <span className="absolute -bottom-2 -left-2 w-5 h-5 bg-blue-500 rounded-full opacity-60"></span>
              </span>
            </h1>
            <div className="flex items-center justify-center gap-7 mb-7">
              <div className="h-1 w-24 bg-blue-500 rounded"></div>
              <h2 className="text-3xl md:text-4xl font-bold opacity-90 tracking-tight">Find Safe Haven</h2>
              <div className="h-1 w-24 bg-blue-500 rounded"></div>
            </div>
            <p className="text-xl md:text-2xl opacity-80 max-w-3xl mx-auto mb-9">
              Connecting people in need with nearby shelters, support services, and compassionate care 💙
            </p>
            <div className="flex justify-center gap-4 mb-12">
              <span className="w-10 h-10 bg-blue-600 rounded-full shadow-lg"></span>
              <span className="w-10 h-10 bg-pink-500 rounded-full shadow-lg"></span>
              <span className="w-10 h-10 bg-blue-900 rounded-full shadow-lg"></span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <Link
                to="/shelter-finder"
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition"
              >
                🔍 Find Shelter Now
              </Link>
              <Link
                to="/about"
                className="px-10 py-4 bg-white/20 text-blue-200 rounded-full text-xl font-bold shadow-lg border-2 border-blue-700 hover:bg-blue-700 hover:text-white hover:scale-105 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=1000&fit=crop"
                alt="People helping each other"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-1">Find Safety</h3>
                <p className="text-lg text-gray-200 mb-3">Discover verified shelters in your area instantly</p>
                <div className="flex gap-2">
                  <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                  <span className="w-3 h-3 bg-pink-400 rounded-full"></span>
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=1000&fit=crop"
                alt="Happy people"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-1">Get Support</h3>
                <p className="text-lg text-gray-200 mb-3">Access resources and compassionate care 24/7</p>
                <div className="flex gap-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-black border-t border-gray-800/70">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              How We Help
            </h2>
            <p className="text-xl text-gray-400 max-w-xl mx-auto">
              Our platform connects you with safe, verified shelters and support services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group p-10 rounded-3xl bg-gradient-to-br from-blue-800/70 to-indigo-900/90 hover:shadow-2xl transition hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
                📍
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Find Nearby Shelters</h3>
              <p className="text-blue-200 text-lg leading-relaxed">
                Use our smart location-based search to find shelters closest to you with real-time availability
              </p>
            </div>
            <div className="group p-10 rounded-3xl bg-gradient-to-br from-pink-800/70 to-rose-900/80 hover:shadow-2xl transition hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-rose-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
                🤝
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Get Instant Help</h3>
              <p className="text-blue-200 text-lg leading-relaxed">
                Access support services, emergency contacts, and resources you need immediately
              </p>
            </div>
            <div className="group p-10 rounded-3xl bg-gradient-to-br from-yellow-700/80 to-orange-900/90 hover:shadow-2xl transition hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">
                🛡️
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Verified & Safe</h3>
              <p className="text-blue-200 text-lg leading-relaxed">
                All shelters are verified for safety, security, and quality of care standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-l from-gray-900 via-gray-800 to-black text-white border-t border-gray-800/70 shadow-xl">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-7">
              <div className="text-5xl font-black mb-2">500+</div>
              <div className="text-lg text-blue-100">Verified Shelters</div>
            </div>
            <div className="p-7">
              <div className="text-5xl font-black mb-2">24/7</div>
              <div className="text-lg text-blue-100">Support Available</div>
            </div>
            <div className="p-7">
              <div className="text-5xl font-black mb-2">10K+</div>
              <div className="text-lg text-blue-100">People Helped</div>
            </div>
            <div className="p-7">
              <div className="text-5xl font-black mb-2">50+</div>
              <div className="text-lg text-blue-100">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-tl from-gray-900 via-gray-700 to-gray-600 border-t border-gray-800/60">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow">
            Need Help Right Now?
          </h2>
          <p className="text-xl text-blue-200 mb-10">
            Don't wait. Find a safe shelter near you in seconds.
          </p>
          <Link
            to="/shelter-finder"
            className="inline-block px-14 py-5 bg-gradient-to-r from-blue-900 to-indigo-700 text-white rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition"
          >
            Find Shelter Now →
          </Link>
        </div>
      </section>
    </div>
  );
}
