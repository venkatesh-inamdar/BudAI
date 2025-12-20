import lamp from "../assets/lamp.jpeg";
const Talks = () => {
  return (
    <div className="w-full bg-orange-300">
      <div className="flex pt-10 mx-4 md:mx-20 pb-10 gap-6 md:gap-40 items-center justify-center md:justify-between flex-col md:flex-row">
        <div className="flex flex-col justify-between items-center w-full md:w-auto">
          <img
            src={lamp}
            alt="lamp"
            width={400}
            className="rounded-2xl w-full max-w-sm md:max-w-md object-cover"
          />
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg mt-4">
            Get in Touch
          </button>
        </div>
        <div className="w-full md:w-[40%] px-4 md:px-0">
          <h1 className="font-semibold text-2xl md:text-4xl">
            Let's Talk <span className="italic">AI</span>
          </h1>
          <p className="text-sm md:text-base mt-4">
            Curious about how AI can transform your brand? Let’s talk. No
            jargon. No bots. Just humans who know how to make AI work for you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Talks;
