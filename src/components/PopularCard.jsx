const PopularCard = ({ image, title }) => {
    return (
      <div className="min-w-[260px] flex-shrink-0 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
        <img src={image} alt={title} className="w-full h-40 object-cover" />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      </div>
    );
  };
  
  export default PopularCard;
  