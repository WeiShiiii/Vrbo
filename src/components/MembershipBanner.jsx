const MembershipBanner = () => {
    return (
      <div className="bg-[#161b3d] text-white rounded-2xl px-6 py-4 mt-10 mx-auto max-w-7xl flex items-center justify-between">
        {/* Left side: icon and message */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <div className="w-2 h-2 bg-[#161b3d] rounded-sm" />
          </div>
          <p className="text-lg font-medium">
            Members always get our best prices when signed in
          </p>
        </div>
  
        {/* Right side: buttons */}
        <div className="flex items-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-full">
            Sign in
          </button>
          <button className="text-white text-sm font-medium hover:underline">
            Learn more
          </button>
        </div>
      </div>
    );
  };
  
  export default MembershipBanner;
  