import { useNavigate, useLocation } from 'react-router-dom';

const CreativitySection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToEnquiry = () => {
    if (location.pathname !== '/') {
      // Navigate to Home first with query param for live deployment
      navigate('/?scroll=enquiry', { state: { scrollToEnquiry: true } });
    } else {
      const element = document.getElementById('enquiry');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-[#f0eee0] py-6 md:py-10 px-2 font-sans text-center">
      <h2 className="text-3xl md:text-7xl font-['Cormorant_Garamond'] font-bold text-[#5a2d4b] mb-1 tracking-wide">
        Creativity born here
      </h2>

      <br />

      <p className="text-[18px] font-['Cormorant_Garamond'] md:text-3xl leading-relaxed mb-4 text-[#5a2d4b]">
        At AD School of Fashion, every student leaves with more than skills — they leave with the confidence to shape their own path in fashion.
      </p>

      <button
        className="font-extrabold font-cormorant bg-[#5a2d4b] text-white font-semibold py-4 px-10 text-2xl rounded-full hover:bg-purple-800 transition duration-500"
        onClick={scrollToEnquiry}
      >
        BOOK NOW
      </button>
    </div>
  );
};

export default CreativitySection;