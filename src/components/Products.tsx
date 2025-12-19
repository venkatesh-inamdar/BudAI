import seedling from "../assets/seedling.png";
import refimage from "../assets/refimage.jpg";
import { ArrowUpRight } from "lucide-react";

const Products = () => {
  const services = [
    "AI-powered creative services",
    "AI digital marketing services",
    "AI Web development services",
    "AI Content marketing services",
  ];
  return (
    <div className="bg-gray-700 pb-4 md:pb-10">
      <div className="mx-4 sm:mx-8 lg:mx-20 md:flex justify-around pt-8">
        <div>
          <div className="mb-20">
            <h1 className="font-semibold text-3xl lg:text-4xl mt-10  lg:mt-15 mb-3 text-white">
              AI-powered marketing services{" "}
            </h1>
            <h3 className="text-2xl text-white leading-0 italic">
              for tomorrow
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, key) => (
              <div
                key={key}
                className="relative rounded-lg overflow-hidden h-48 sm:h-56 hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                <img
                  src={refimage}
                  alt="Service Image"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <div className="w-full flex justify-between items-center gap-2">
                    <h2 className="text-white text-sm font-bold drop-shadow-lg">
                      {service}
                    </h2>
                    <ArrowUpRight
                      className="text-white bg-orange-500 rounded-full p-1 "
                      size={20}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <img
            src={seedling}
            alt="Seedling"
            width={570}
            className="rounded-lg hover:scale-105 transition-all duration-300 mt-10 md:mt-0"
          />
        </div>
      </div>
    </div>
  );
};

export default Products;
