import headerLogo from "../assets/headerLogo.png";

const Footer = () => {
  const pointers = [
    "Services",
    "Solutions",
    "AIGallery",
    "Services",
    "Solutions",
    "AIGallery",
    "Contact us",
    "Carrers",
    "AIBlogs",
  ];
  return (
    <div className="w-full   bg-gray-900 pb-6">
      <div className="flex flex-col gap-6 md:gap-8 px-4 md:px-10 py-6 md:py-8 border-t border-white">
        {/* Logo and Description Section */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-0 md:justify-around md:items-start">
          <div className="flex flex-col space-y-3 md:space-y-4 w-full md:w-1/3">
            <img src={headerLogo} alt="Logo" width={120} height={70} />
            <p className="text-white text-sm md:text-base leading-relaxed">
              Welcome to the future, Bud Ai World, where human ingenuity meets
              AI brilliance. Get ready to embrace marketing services & solutions
              that break molds & blow minds, both in marketing communications
              and operations paradigms.
            </p>
          </div>

          {/* Links Grid Section */}
          <div className="grid grid-cols-2 md:grid-cols-3 w-full md:w-1/3 gap-y-3 md:gap-y-4">
            {pointers.map((pointer, key) => (
              <span
                key={key}
                className="cursor-pointer text-white text-sm md:text-base hover:text-gray-300 transition-colors"
              >
                {pointer}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white" />

      {/* Footer Bottom Section */}
      <div className="flex flex-col md:flex-row justify-center md:justify-around items-center gap-3 md:gap-0">
        <div className="text-white p-3 md:p-4 text-center text-xs md:text-sm">
          Copyright © Bud 2026
        </div>
        <div className="text-white p-3 md:p-4 text-center text-xs md:text-sm">
          Terms & Conditions | Privacy Policy
        </div>
      </div>
    </div>
  );
};

export default Footer;
