import imagealt from "../assets/imagealt.jpg";

import "../index.css";

export default function Carousel() {
  const carosuselItems = [
    "Business Operations & Automation Solutions",
    "Sales & Lead Management Solution",
    "Marketing & Creative Intelligence Solutions",
    "Website, App & Digital Presence Solutions",
    "Customer Support & Service AI Solutions",
    "HR, Talent & Training AI Solutions",
  ];
  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {carosuselItems.map((item, index) => (
        <div key={index} className="relative w-50 h-64">
          <img
            src={imagealt}
            alt={item}
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute bottom-2 left-0 right-0  p-4 rounded-b-lg ">
            <h3 className="text-white text-center  text-sm font-semibold">
              {item}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}
