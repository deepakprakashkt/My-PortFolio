// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function Portfolio() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div className={dark ? "min-h-screen bg-gray-900 text-white p-6" : "min-h-screen bg-gray-50 text-gray-900 p-6"}>
//       {/* Navbar */}
//       <nav className="flex justify-between items-center mb-12 bg-white/20 backdrop-blur-md p-4 rounded-2xl shadow">
//         <h1 className="text-3xl font-bold tracking-wide">Deepak Kumar</h1>
//         <div className="flex gap-6 text-lg font-medium">
//           <a href="#home" className="hover:text-blue-400 transition">Home</a>
//           <a href="#about" className="hover:text-blue-400 transition">About</a>
//           <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
//           <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
//           <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
//         </div>
//         <button
//           onClick={() => setDark(!dark)}
//           className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
//         >
//           {dark ? "Light Mode" : "Dark Mode"}
//         </button>
//       </nav>

//       {/* Home Section */}
//       <motion.section
//         id="home"
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="mt-16 text-center"
//       >
//         <h2 className="text-5xl font-extrabold mb-4">React Developer 👨‍💻</h2>
//         <p className="text-xl max-w-2xl mx-auto leading-relaxed">
//           I build modern, fast, responsive and industry-grade web applications using React.js.
//           I help businesses grow with clean UI and high-performance frontends.
//         </p>
//         <a href="#contact" className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg">
//           Hire Me
//         </a>
//       </motion.section>

//       {/* About Section */}
//       <section id="about" className="mt-24">
//         <h2 className="text-3xl font-bold mb-4">About Me</h2>
//         <p className="text-lg max-w-3xl leading-relaxed">
//           I'm Deepak Kumar, a professional React Developer from Patna with strong skills in
//           modern frontend technologies. I create responsive and scalable web applications.
//           I have completed BCA and currently advancing towards Full Stack Development.
//           My goal is to work in a reputed IT company and deliver real-world impactful solutions.
//         </p>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="mt-24">
//         <h2 className="text-3xl font-bold mb-4">Skills</h2>
//         <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-lg">
//           {[
//             "HTML","CSS","JavaScript","React JS","Tailwind CSS","API Integration","Git & GitHub","Responsive Design",
//           ].map((skill) => (
//             <motion.li
//               key={skill}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow text-center font-semibold"
//             >
//               {skill}
//             </motion.li>
//           ))}
//         </ul>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="mt-24">
//         <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
//         <div className="grid md:grid-cols-2 gap-6">
//           {[
//             {
//               title: "React Business Website",
//               desc: "Fully responsive multi-page business website built using React Router and Tailwind.",
//             },
//             {
//               title: "React Weather App",
//               desc: "API-powered real-time weather application built with React + Axios.",
//             },
//             {
//               title: "E-Commerce Frontend",
//               desc: "Product listing, cart system and reusable components using React state.",
//             },
//             {
//               title: "Admin Dashboard",
//               desc: "Analytics dashboard with charts, tables and filters using modern UI.",
//             },
//           ].map((p) => (
//             <motion.div
//               key={p.title}
//               whileHover={{ scale: 1.02 }}
//               className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow transition"
//             >
//               <h3 className="text-xl font-bold mb-2">{p.title}</h3>
//               <p className="leading-relaxed">{p.desc}</p>
//               <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
//                 Live Demo
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="mt-24 mb-20">
//         <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
//         <form className="grid gap-4 max-w-lg">
//           <input type="text" placeholder="Your Name" className="p-3 rounded-xl bg-white/10 backdrop-blur-md" />
//           <input type="email" placeholder="Your Email" className="p-3 rounded-xl bg-white/10 backdrop-blur-md" />
//           <textarea placeholder="Message" className="p-3 rounded-xl bg-white/10 backdrop-blur-md"></textarea>
//           <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
//             Send Message
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }









// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function Portfolio() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       className={
//         dark
//           ? "min-h-screen bg-gray-900 text-white p-6"
//           : "min-h-screen bg-gray-50 text-gray-900 p-6"
//       }
//     >
//       {/* Navbar */}
//       <nav className="flex flex-wrap justify-between items-center mb-12 bg-white/20 backdrop-blur-md p-4 rounded-2xl shadow gap-4">
//         <h1 className="text-3xl font-bold tracking-wide">Deepak Kumar</h1>

//         <div className="flex flex-wrap gap-4 sm:gap-6 text-lg font-medium justify-center w-full sm:w-auto">
//           <a href="#home" className="hover:text-blue-400 transition">
//             Home
//           </a>
//           <a href="#about" className="hover:text-blue-400 transition">
//             About
//           </a>
//           <a href="#skills" className="hover:text-blue-400 transition">
//             Skills
//           </a>
//           <a href="#projects" className="hover:text-blue-400 transition">
//             Projects
//           </a>
//           <a href="#contact" className="hover:text-blue-400 transition">
//             Contact
//           </a>
//         </div>

//         <button
//           onClick={() => setDark(!dark)}
//           className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition w-full sm:w-auto"
//         >
//           {dark ? "Light Mode" : "Dark Mode"}
//         </button>
//       </nav>

//       {/* Home Section */}
//       <motion.section
//         id="home"
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="mt-16 text-center px-2"
//       >
//         <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
//           React Developer 👨‍💻
//         </h2>
//         <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
//           I build modern, fast, responsive and industry-grade web applications
//           using React.js. I help businesses grow with clean UI and
//           high-performance frontends.
//         </p>
//         <a
//           href="#contact"
//           className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
//         >
//           Hire Me
//         </a>
//       </motion.section>

//       {/* About Section */}
//       <section id="about" className="mt-24 px-2">
//         <h2 className="text-3xl font-bold mb-4">About Me</h2>
//         <p className="text-lg max-w-3xl leading-relaxed">
//           I'm Deepak Kumar, a professional React Developer from Patna with
//           strong skills in modern frontend technologies. I create responsive and
//           scalable web applications. I have completed BCA and currently
//           advancing towards Full Stack Development. My goal is to work in a
//           reputed IT company and deliver real-world impactful solutions.
//         </p>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="mt-24 px-2">
//         <h2 className="text-3xl font-bold mb-4">Skills</h2>
//         <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-lg">
//           {[
//             "HTML",
//             "CSS",
//             "JavaScript",
//             "React JS",
//             "Tailwind CSS",
//             "API Integration",
//             "Git & GitHub",
//             "Responsive Design",
//           ].map((skill) => (
//             <motion.li
//               key={skill}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow text-center font-semibold"
//             >
//               {skill}
//             </motion.li>
//           ))}
//         </ul>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="mt-24 px-2">
//         <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
//         <div className="grid sm:grid-cols-2 gap-6">
//           {[
//             {
//               title: "React Business Website",
//               desc: "Fully responsive multi-page business website built using React Router and Tailwind.",
//             },
//             {
//               title: "React Weather App",
//               desc: "API-powered real-time weather application built with React + Axios.",
//             },
//             {
//               title: "E-Commerce Frontend",
//               desc: "Product listing, cart system and reusable components using React state.",
//             },
//             {
//               title: "Admin Dashboard",
//               desc: "Analytics dashboard with charts, tables and filters using modern UI.",
//             },
//           ].map((p) => (
//             <motion.div
//               key={p.title}
//               whileHover={{ scale: 1.02 }}
//               className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow transition"
//             >
//               <h3 className="text-xl font-bold mb-2">{p.title}</h3>
//               <p className="leading-relaxed">{p.desc}</p>
//               <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition w-full sm:w-auto">
//                 Live Demo
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="mt-24 mb-20 px-2">
//         <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
//         <form className="grid gap-4 max-w-lg w-full">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="p-3 rounded-xl bg-white/10 backdrop-blur-md"
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             className="p-3 rounded-xl bg-white/10 backdrop-blur-md"
//           />
//           <textarea
//             placeholder="Message"
//             className="p-3 rounded-xl bg-white/10 backdrop-blur-md"
//           ></textarea>
//           <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition w-full sm:w-auto">
//             Send Message
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }












///  fully reponsive and lookup



// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function Portfolio() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       className={
//         dark
//           ? "min-h-screen bg-gray-900 text-white"
//           : "min-h-screen bg-gray-100 text-gray-900"
//       }
//     >
//       {/* Navbar */}
//       <nav className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-xl shadow-lg">
//         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
//           <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">
//             Deepak Kumar
//           </h1>

//           <div className="hidden md:flex gap-8 text-lg font-medium">
//             <a href="#home" className="hover:text-blue-500 transition">Home</a>
//             <a href="#about" className="hover:text-blue-500 transition">About</a>
//             <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
//             <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
//             <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
//           </div>

//           <button
//             onClick={() => setDark(!dark)}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
//           >
//             {dark ? "Light" : "Dark"}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <div className="md:hidden flex justify-center gap-4 py-3 bg-white/20 backdrop-blur-lg shadow">
//           <a href="#home" className="hover:text-blue-500 transition">Home</a>
//           <a href="#about" className="hover:text-blue-500 transition">About</a>
//           <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
//           <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
//           <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
//         </div>
//       </nav>

//       {/* Home Section */}
//       <motion.section
//         id="home"
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="scroll-mt-18 pt-36 text-center px-4"
//       >
//         <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
//           React Developer 👨‍💻
//         </h2>
//         <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
//           I build modern, fast, responsive and industry-grade web applications
//           using React.js. I help businesses grow with clean UI and fast
//           performance.
//         </p>
//         <a
//           href="#contact"
//           className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
//         >
//           Hire Me
//         </a>
//       </motion.section>

//       {/* About Section */}
//       <section id="about" className="scroll-mt-18 pt-24 px-4 max-w-4xl mx-auto">
//         <h2 className="text-3xl font-bold mb-4">About Me</h2>
//         <p className="text-lg leading-relaxed">
//           I'm Deepak Kumar, a professional React Developer from Patna with
//           strong skills in modern frontend technologies. I create responsive and
//           scalable web applications. I have completed BCA and currently moving
//           toward Full Stack Development. My goal is to work in a reputed IT
//           company and build impactful digital solutions.
//         </p>
//       </section>

//       {/* Skills */}
//       <section id="skills" className="scroll-mt-18 pt-24 px-4 max-w-5xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6">Skills</h2>
//         <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-lg">
//           {[
//             "HTML",
//             "CSS",
//             "JavaScript",
//             "React JS",
//             "Tailwind CSS",
//             "API Integration",
//             "Git & GitHub",
//             "Responsive Design",
//           ].map((skill) => (
//             <motion.li
//               key={skill}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow text-center font-semibold"
//             >
//               {skill}
//             </motion.li>
//           ))}
//         </ul>
//       </section>

//       {/* Projects */}
//       <section id="projects" className="scroll-mt-18 pt-24 px-4 max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
//         <div className="grid sm:grid-cols-2 gap-6">
//           {[
//             {
//               title: "React Business Website",
//               desc: "Responsive multi-page business website using React Router + Tailwind.",
//             },
//             {
//               title: "React Weather App",
//               desc: "API-based live weather app using React + Axios.",
//             },
//             {
//               title: "E-Commerce Frontend",
//               desc: "Cart system & product UI with reusable components.",
//             },
//             {
//               title: "Admin Dashboard",
//               desc: "Charts, tables, filters with modern UI.",
//             },
//           ].map((p) => (
//             <motion.div
//               key={p.title}
//               whileHover={{ scale: 1.02 }}
//               className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow transition"
//             >
//               <h3 className="text-xl font-bold mb-2">{p.title}</h3>
//               <p>{p.desc}</p>
//               <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
//                 Live Demo
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="scroll-mt-18 pt-24 pb-20 px-4 max-w-lg mx-auto">
//         <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
//         <form className="grid gap-4">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//           />
//           <textarea
//             placeholder="Message"
//             className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//           ></textarea>
//           <button
//             className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }





//// now with contact employeer








// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function Portfolio() {
//     const [dark, setDark] = useState(false);

//     return (
//         <div
//             className={
//                 dark
//                     ? "min-h-screen bg-gray-900 text-white"
//                     : "min-h-screen bg-gray-100 text-gray-900"
//             }
//         >
//             {/* Navbar */}
//             <nav className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-xl shadow-lg">
//                 <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
//                     <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">
//                         Deepak Kumar
//                     </h1>

//                     <div className="hidden md:flex gap-8 text-lg font-medium">
//                         <a href="#home" className="hover:text-blue-500 transition">Home</a>
//                         <a href="#about" className="hover:text-blue-500 transition">About</a>
//                         <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
//                         <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
//                         <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
//                     </div>

//                     <button
//                         onClick={() => setDark(!dark)}
//                         className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
//                     >
//                         {dark ? "Light" : "Dark"}
//                     </button>
//                 </div>

//                 {/* Mobile Navigation */}
//                 <div className="md:hidden flex justify-center gap-4 py-3 bg-white/20 backdrop-blur-lg shadow">
//                     <a href="#home" className="hover:text-blue-500 transition">Home</a>
//                     <a href="#about" className="hover:text-blue-500 transition">About</a>
//                     <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
//                     <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
//                     <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
//                 </div>
//             </nav>

//             {/* Home Section */}
//             <motion.section
//                 id="home"
//                 initial={{ opacity: 0, y: 40 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="scroll-mt-20 pt-36 text-center px-4"
//             >
//                 <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
//                     React Developer 👨‍💻
//                 </h2>
//                 <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
//                     I build modern, fast, responsive and industry-grade web applications
//                     using React.js.
//                 </p>
//                 <a
//                     href="#contact"
//                     className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
//                 >
//                     Hire Me
//                 </a>
//             </motion.section>

//             {/* About Section */}
//             <section id="about" className="scroll-mt-20 pt-24 px-4 max-w-4xl mx-auto">
//                 <h2 className="text-3xl font-bold mb-4">About Me</h2>
//                 <p className="text-lg leading-relaxed">
//                     I'm Deepak Kumar, a professional React Developer from Patna with
//                     strong skills in modern frontend technologies. I create responsive and
//                     scalable web applications. I have completed BCA and currently moving
//                     toward Full Stack Development. My goal is to work in a reputed IT
//                     company and build impactful digital solutions.
//                 </p>
//             </section>


//             {/* Skills */}
//             <section id="skills" className="scroll-mt-20 pt-24 px-4 max-w-5xl mx-auto">
//                 <h2 className="text-3xl font-bold mb-6">Skills</h2>
//                 <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-lg">
//                     {[
//                         "HTML",
//                         "CSS",
//                         "JavaScript",
//                         "React JS",
//                         "Tailwind CSS",
//                         "API Integration",
//                         "Git & GitHub",
//                         "Responsive Design",
//                     ].map((skill) => (
//                         <motion.li
//                             key={skill}
//                             whileHover={{ scale: 1.05 }}
//                             className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow text-center font-semibold"
//                         >
//                             {skill}
//                         </motion.li>
//                     ))}
//                 </ul>
//             </section>

//             {/* Projects */}
//             <section id="projects" className="scroll-mt-20 pt-24 px-4 max-w-6xl mx-auto">
//                 <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
//                 <div className="grid sm:grid-cols-2 gap-6">
//                     {[
//                         { title: "React Business Website", desc: "Multi-page site with Tailwind." },
//                         { title: "React Weather App", desc: "Live API-based weather app." },
//                         { title: "E-Commerce Frontend", desc: "Cart system + product UI." },
//                         { title: "Admin Dashboard", desc: "Charts, tables & filters." },
//                     ].map((p) => (
//                         <motion.div
//                             key={p.title}
//                             whileHover={{ scale: 1.02 }}
//                             className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow transition"
//                         >
//                             <h3 className="text-xl font-bold mb-2">{p.title}</h3>
//                             <p>{p.desc}</p>
//                             <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
//                                 Live Demo
//                             </button>
//                         </motion.div>
//                     ))}
//                 </div>
//             </section>

//             {/* Contact (UPDATED + WhatsApp) */}
//             <section id="contact" className="scroll-mt-20 pt-24 pb-20 px-4 max-w-lg mx-auto">
//                 <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

//                 <form
//                     onSubmit={(e) => {
//                         e.preventDefault();

//                         const name = e.target.name.value;
//                         const email = e.target.email.value;
//                         const message = e.target.message.value;

//                         const whatsappURL = `https://wa.me/919939584178?text=New Message From Portfolio:%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

//                         window.open(whatsappURL, "_blank");
//                     }}
//                     className="grid gap-4"
//                 >
//                     <input
//                         name="name"
//                         type="text"
//                         placeholder="Your Name"
//                         className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//                         required
//                     />
//                     <input
//                         name="email"
//                         type="email"
//                         placeholder="Your Email"
//                         className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//                         required
//                     />
//                     <textarea
//                         name="message"
//                         placeholder="Message"
//                         className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
//                         required
//                     ></textarea>

//                     <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
//                         Send on WhatsApp
//                     </button>
//                 </form>
//             </section>
//         </div>
//     );
// }






import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
    const [dark, setDark] = useState(false);
    const [active, setActive] = useState("home");

    const sections = ["home", "about", "skills", "projects", "contact"];

    // Detect active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            sections.forEach((id) => {
                const sec = document.getElementById(id);
                if (sec) {
                    const rect = sec.getBoundingClientRect();
                    if (rect.top <= 120 && rect.bottom >= 120) {
                        setActive(id);
                    }
                }
            });
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={
                dark
                    ? "min-h-screen bg-gray-900 text-white"
                    : "min-h-screen bg-gray-100 text-gray-900"
            }
        >
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-xl shadow-lg">
                <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">
                        Deepak Kumar
                    </h1>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-8 text-lg font-medium">
                        <a
                            href="#home"
                            className={`${active === "home" ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            Home
                        </a>
                        <a
                            href="#about"
                            className={`${active === "about" ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            About
                        </a>
                        <a
                            href="#skills"
                            className={`${active === "skills" ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            Skills
                        </a>
                        <a
                            href="#projects"
                            className={`${active === "projects" ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            Projects
                        </a>
                        <a
                            href="#contact"
                            className={`${active === "contact" ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            Contact
                        </a>
                    </div>

                    <button
                        onClick={() => setDark(!dark)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
                    >
                        {dark ? "Light" : "Dark"}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden flex justify-center gap-4 py-3 bg-white/20 backdrop-blur-lg shadow">
                    {sections.map((s) => (
                        <a
                            key={s}
                            href={`#${s}`}
                            className={`${active === s ? "text-green-500 font-bold" : ""} hover:text-blue-500`}
                        >
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                        </a>
                    ))}
                </div>
            </nav>

            {/* ---------- Your Original Sections Below ---------- */}

            <motion.section
                id="home"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="scroll-mt-20 pt-36 text-center px-4"
            >
                <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
                    Website Developer 👨‍💻
                </h2>
                <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
                    I build modern, fast, responsive and industry-grade web applications
                    using React.js.
                </p>
                <a
                    href="#contact"
                    className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
                >
                    Hire Me
                </a>
            </motion.section>

            <section id="about" className="scroll-mt-20 pt-24 px-4 max-w-4xl mx-auto">
                 <h2 className="text-3xl font-bold mb-4">About Me</h2>
                  <p className="text-lg leading-relaxed">
                     I'm Deepak Kumar, a professional React Developer from Patna with
                      strong skills in modern frontend technologies. I create responsive and
                      scalable web applications. I have completed BCA and currently moving
                      toward Full Stack Development. My goal is to work in a reputed IT
                      company and build impactful digital solutions.
                  </p>
              </section>

            <section id="skills" className="scroll-mt-20 pt-24 px-4 max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Skills</h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-lg">
                    {[
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "React JS",
                        "Tailwind CSS",
                        "API Integration",
                        "Git & GitHub",
                        "Responsive Design",
                    ].map((skill) => (
                        <motion.li
                            key={skill}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow text-center font-semibold"
                        >
                            {skill}
                        </motion.li>
                    ))}
                </ul>
            </section>

            <section id="projects" className="scroll-mt-20 pt-24 px-4 max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                    {[
                        { title: "React Business Website", desc: "Multi-page site with Tailwind." },
                        { title: "React Weather App", desc: "Live API-based weather app." },
                        { title: "E-Commerce Frontend", desc: "Cart system + product UI." },
                        { title: "Admin Dashboard", desc: "Charts, tables & filters." },
                    ].map((p) => (
                        <motion.div
                            key={p.title}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow transition"
                        >
                            <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                            <p>{p.desc}</p>
                            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
                                Live Demo
                            </button>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section id="contact" className="scroll-mt-20 pt-24 pb-20 px-4 max-w-lg mx-auto">
                <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const name = e.target.name.value;
                        const email = e.target.email.value;
                        const message = e.target.message.value;

                        const whatsappURL = `https://wa.me/919939584178?text=New Message From Portfolio:%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
                        window.open(whatsappURL, "_blank");
                    }}
                    className="grid gap-4"
                >
                    <input
                        name="name"
                        type="text"
                        placeholder="Your Name"
                        className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
                        required
                    />
                    <input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Message"
                        className="p-3 rounded-xl bg-white/20 backdrop-blur-md"
                        required
                    ></textarea>

                    <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
                        Send on WhatsApp
                    </button>
                </form>
            </section>
        </div>
    );
}
