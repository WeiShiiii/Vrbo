import PromoCard from "./PromoCard";

const promos = [
    {
      title: "Last minute deals on thousands of stays",
      cta: "Book now",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Ways to save this summer",
      cta: "Book now",
      image: "https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "You can fit a lot of vacation into a weekend",
      cta: "Book now",
      image: "https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=800&q=80"
    }
  ];
  

const PromoSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-10 flex flex-wrap gap-6 justify-center">
      {promos.map((promo, index) => (
        <PromoCard key={index} {...promo} />
      ))}
    </div>
  );
};

export default PromoSection;
