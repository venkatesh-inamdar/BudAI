const Home = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center gap-4 bg-gray-500 ">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-0">
        A<span className="text-orange-500">I</span> POWERED BY{" "}
      </h1>
      <h3 className="md:text-3xl text-2xl text-white leading-0 italic mb-5">
        Human Intelligence
      </h3>
      <button className="bg-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 text-white rounded-2xl hover:bg-orange-600 transition-colors">
        Book a demo
      </button>
    </div>
  );
};

export default Home;
