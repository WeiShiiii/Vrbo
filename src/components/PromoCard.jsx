const PromoCard = ({ title, cta, image }) => {
    return (
      <div className="flex w-[360px] h-[140px] rounded-2xl overflow-hidden shadow-md">
        {/* Left: Blue text section */}
        <div className="bg-[#0074E4] text-white p-4 w-[55%] flex flex-col justify-between">
          <div className="text-lg font-semibold leading-tight">{title}</div>
          <button className="text-sm font-medium underline flex items-center gap-1">
            {cta} <span>→</span>
          </button>
        </div>
  
        {/* Right: Image */}
        <img
          src={image}
          alt="promo"
          className="object-cover w-[45%] h-full"
        />
      </div>
    );
  };
  
  export default PromoCard;
  