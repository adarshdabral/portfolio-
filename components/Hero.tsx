export default function Hero() {
  return (
    <section className="w-full h-[90vh] bg-black text-white flex items-center px-10">

      {/* Left Side */}
      <div className="w-1/2 space-y-6">

        <h1 className="text-5xl font-bold leading-tight">
          Hi, I'm <span className="text-yellow-400">Adarsh Dabral</span>
        </h1>

        <h2 className="text-2xl text-gray-300">
          Full Stack Developer • AI Enthusiast • Builder
        </h2>

        <p className="text-gray-400 max-w-xl">
          I build scalable web apps, AI-powered systems, and digital products 
          that solve real-world problems. Passionate about startups, innovation, 
          and creating impact through technology.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
            View Projects
          </button>

          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
            Contact Me
          </button>
        </div>

      </div>

      {/* Right Side */}
      <div className="w-1/2 flex justify-center">
        <div className="w-80 h-80 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full blur-3xl opacity-30 absolute"></div>

        <img
          src="/developer.png"
          alt="Developer"
          className="relative w-[400px]"
        />
      </div>

    </section>
  );
}