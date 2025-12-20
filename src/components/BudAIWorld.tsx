import group from "../assets/group.png";
import expert from "../assets/expert.png";
import intelligence from "../assets/intelligence.png";
import mindset from "../assets/mindset.png";
import Carousel from "./carousel";
const BudAIWorld = () => {
  const content = [
    {
      image: group,
      title: "Human-first approach",
      description:
        "Every project at Bud AI World starts with an idea, not an algorithm. The human brain fuels the AI super brain.",
    },
    {
      image: expert,
      title: "Expert Legacy",
      description:
        "Two decades of marketing brilliance as an integrated communications agency, Bud is now supercharged with AI into Bud AI World.",
    },
    {
      image: intelligence,
      title: "Affordable intelligence",
      description:
        "High-end results at cost-efficient scales. We know the art of making milestones in minutes with AI.",
    },
    {
      image: mindset,
      title: "Future-ready mindset",
      description:
        "We don’t follow AI trends, but we build them. We are abreast of the dynamic algorithm changes, and we make our clients future-ready.",
    },
  ];

  return (
    <div className="w-full min-h-screen mt-10">
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-col">
          <h1 className="text-white text-2xl md:text-3xl font-semibold">
            A<span className="text-orange-500">I</span>-powered
          </h1>
          <h3 className="text-white text-xl">marketing solutions</h3>
        </div>
        <Carousel />
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto px-4 mt-10">
          <button className="bg-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 text-white rounded-2xl hover:bg-orange-600 transition-colors whitespace-nowrap">
            Explore AI-powered services
          </button>
          <button className="bg-black text-white border border-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 rounded-2xl hover:bg-gray-900 transition-colors whitespace-nowrap">
            Book a Free Consultation
          </button>
        </div>
      </div>
      <div className=" flex items-center justify-center py-10">
        <div className=" my-10 flex flex-col items-center gap-4">
          <div className="flex flex-col items-center ">
            <div className="flex flex-col items-center">
              <h1 className="text-white text-4xl font-semibold">Why</h1>
              <h3 className="text-white text-2xl italic">BUD AI world</h3>
            </div>
            <p className="text-white w-[50%] text-center mt-4 mb-10">
              Being in the field for over 15 years, we’ve mastered the art of
              artificial intelligence in marketing. Unlike other marketing
              agencies, we don’t just use AI, but we redefine how marketing
              works with it.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-6 px-4 md:px-0">
            {content.map((item, index) => (
              <div
                key={index}
                className="w-60 border border-white rounded-2xl px-3 py-3 border-r-0 shadow-2xl flex flex-col justify-between"
              >
                <img src={item.image} alt={item.title} className="w-16 h-16" />
                <h3 className="text-white">{item.title}</h3>
                <p className="text-white text-sm">{item.description}</p>
              </div>
            ))}
          </div>
          <button className="bg-orange-500 text-sm lg:text-base px-4 lg:px-6 mt-6 py-2 lg:py-3 text-white rounded-2xl hover:bg-orange-600 transition-colors whitespace-nowrap">
            Book a consultation now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudAIWorld;
