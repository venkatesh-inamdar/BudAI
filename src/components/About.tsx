import ailogo from "../assets/ailogo.png";
import product0 from "../assets/product0.png";
import product1 from "../assets/product1.png";

const About = () => {
  return (
    <div className="w-full min-h-screen bg-amber-200 mt-0 py-12 sm:py-20">
      <div className="mx-4 sm:mx-8 lg:mx-20">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold pt-5">
          AMAZING <span className="text-orange-500">I</span>DEAS MEET{" "}
        </h1>
        <span className="block text-xl sm:text-2xl mt-2">
          Artificial Intelligence
        </span>
        <p className="w-full md:w-[40%] leading-relaxed text-sm sm:text-base mt-4">
          It is true that AI can never replace human thinking. But a human who
          leverages the power of AI will definitely take over. And when AI gets
          into the hands of a creative marketing communications agency like Bud,
          the possibilities are infinite.
        </p>
        <img
          src={ailogo}
          alt="AI Logo"
          className="w-full mt-12 sm:mt-20 mb-8"
        />
        <div className="flex flex-col lg:flex-row justify-around mb-20 lg:items-center gap-4 lg:gap-6">
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <button className="bg-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 text-white rounded-2xl hover:bg-orange-600 transition-colors whitespace-nowrap">
              Explore AI-powered services
            </button>
            <button className="bg-black text-white border border-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 rounded-2xl hover:bg-gray-900 transition-colors whitespace-nowrap">
              Book a Free Consultation
            </button>
          </div>
          <p className="text-sm sm:text-start leading-relaxed text-gray-800 w-full lg:w-auto lg:max-w-xs">
            <span className="font-semibold text-md">
              Welcome to Bud Ai World
            </span>
            , your one-stop destination for solutions that are insanely
            affordable and for services that are extraordinarily mind-blowing.
            Get ready to push the bars of creative thinking and expand the
            limits of what is really possible! Gear up to embrace the future!
          </p>
        </div>
      </div>
      <div className="md:flex justify-around items-center mx-4 sm:mx-8 lg:mx-20 gap-6">
        <div className="flex flex-col justify-center md:w-1/2 lg:w-1/2 max-w-lg mx-30">
          <h1 className="font-semibold text-3xl md:text-4xl mb-3">
            Turning creatives <span className="text-orange-500">i</span>nto
          </h1>
          <h3 className="text-xl md:text-2xl text-gray-800 mx-5 leading-0 italic">
            immersive experiences through AI
          </h3>
        </div>

        <div className="flex w-1/2 md:w-1/2 gap-6 justify-center items-center">
          <img
            src={product0}
            alt="Product 0"
            className="w-0 md:w-70 rounded-lg object-cover shadow-md"
          />
          <img
            src={product1}
            alt="Product 1"
            className="w-0 md:w-70 rounded-lg object-cover shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
