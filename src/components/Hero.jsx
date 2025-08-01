import { useState } from "react";
import { FaUser, FaCalendarAlt, FaMapMarkerAlt, FaSearch } from "react-icons/fa";
import DateModal from "./DateModal";

// Helper to format flexible selection into summary string
function formatFlexibleSummary(flexibleConfig) {
  if (!flexibleConfig) return "";

  const lengthLabel = flexibleConfig.length.label; // e.g., "2-3 nights"
  const months = flexibleConfig.months || []; // e.g., ["August-2025","September-2025"]

  // Convert to short month names, dedupe, preserve order
  const shortMonths = months
    .map((m) => {
      const [monthName] = m.split("-");
      return monthName.slice(0, 3);
    })
    .filter((v, i, a) => a.indexOf(v) === i);

  const monthsPart = shortMonths.length ? " in " + shortMonths.join(", ") : "";

  return `${lengthLabel}${monthsPart}`; // e.g., "2-3 nights in Aug, Sep"
}

const Hero = () => {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [flexibleConfig, setFlexibleConfig] = useState(null);
  const [guests, setGuests] = useState(2);
  const [locationOpen, setLocationOpen] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [travelerOpen, setTravelerOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [withPets, setWithPets] = useState(false);

  const destinations = [
    "New York",
    "Los Angeles",
    "San Francisco",
    "Miami",
    "Chicago",
    "Orlando",
    "Hawaii",
    "Paris",
    "Tokyo",
    "London",
  ];

  const filtered = destinations.filter(
    (place) =>
      place.toLowerCase().includes(location.toLowerCase()) && location.trim() !== ""
  );

  // Combined display for date field
  const dateDisplay = (() => {
    if (flexibleConfig) {
      return formatFlexibleSummary(flexibleConfig);
    }
    if (startDate && endDate) {
      const opts = { month: "short", day: "numeric" };
      return `${startDate.toLocaleDateString(undefined, opts)} → ${endDate.toLocaleDateString(
        undefined,
        opts
      )}`;
    }
    return "Select dates";
  })();

  return (
    <div
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Hero heading */}
      <div className="absolute top-1/3 text-center text-white text-4xl font-light">
        Entire place, just for you
      </div>

      {/* Search box */}
      <div className="absolute top-1/2 transform -translate-y-1/2 bg-white rounded-xl shadow-xl p-4 flex flex-wrap items-center gap-4 w-[90%] max-w-4xl">
        {/* Location field */}
        <div className="flex flex-col flex-1 relative min-w-[180px]">
          <label className="text-xs text-gray-500">Where to?</label>
          <div
            className="flex items-center border rounded-lg px-3 py-2 cursor-pointer"
            onClick={() => setLocationOpen((o) => !o)}
          >
            <FaMapMarkerAlt className="text-gray-400 mr-2" />
            <span className={`text-sm ${location ? "text-gray-800" : "text-gray-500"}`}>
              {location || "Search destinations"}
            </span>
          </div>

          {/* Pop-up with real input and suggestions */}
          {locationOpen && (
            <div className="absolute top-full mt-4 left-0 z-10 w-[28rem] bg-white rounded-2xl shadow-2xl py-8 px-6">
              <h3 className="text-2xl font-semibold text-gray-700 mb-6 text-left">Where to?</h3>

              <div className="flex flex-col items-center justify-center text-gray-700">
                <FaSearch className="text-4xl mb-4 text-gray-800" />
                <p className="text-center text-sm max-w-xs">
                  Search by destination, accommodations, or landmark
                </p>
              </div>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Try 'New York', 'Hawaii', 'Orlando'..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    setLocationOpen(false);
                  }
                }}
                className="mt-6 w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-blue-500"
                autoFocus
              />

              {filtered.length > 0 && (
                <ul className="mt-3 border-t pt-3 space-y-2 max-h-40 overflow-y-auto">
                  {filtered.map((place) => (
                    <li
                      key={place}
                      className="text-sm text-gray-700 px-3 py-2 hover:bg-gray-100 rounded cursor-pointer"
                      onClick={() => {
                        setLocation(place);
                        setLocationOpen(false);
                      }}
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Date range / flexible picker */}
        <div className="flex flex-col flex-1 relative min-w-[180px]">
          <label className="text-xs text-gray-500">Dates</label>
          <div
            className="flex items-center border rounded-lg px-3 py-2 cursor-pointer"
            onClick={() => setShowDateModal(true)}
          >
            <FaCalendarAlt className="text-gray-400 mr-2" />
            <span className="text-sm text-gray-800">{dateDisplay}</span>
          </div>
        </div>

        {/* Traveler selector */}
        <div className="flex flex-col flex-1 relative min-w-[180px]">
          <label className="text-xs text-gray-500">Travelers</label>
          <div
            className="flex items-center border rounded-lg px-3 py-2 cursor-pointer"
            onClick={() => setTravelerOpen((o) => !o)}
          >
            <FaUser className="text-gray-400 mr-2" />
            <span className="text-sm text-gray-800">
              {adults + children} {adults + children === 1 ? "traveler" : "travelers"}
            </span>
          </div>

          {travelerOpen && (
            <div className="absolute top-full mt-2 left-0 z-20 w-[22rem] bg-white rounded-xl shadow-xl p-6 text-gray-800">
              {/* Adults */}
              <div className="flex items-center justify-between mb-4">
                <span>Adults</span>
                <div className="flex items-center gap-2">
                  <button
                    className="border rounded-full w-8 h-8 flex items-center justify-center text-lg"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                  >
                    −
                  </button>
                  <span>{adults}</span>
                  <button
                    className="border rounded-full w-8 h-8 flex items-center justify-center text-lg"
                    onClick={() => setAdults(adults + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div>Children</div>
                  <div className="text-sm text-gray-500">Ages 0 to 17</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="border rounded-full w-8 h-8 flex items-center justify-center text-lg"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                  >
                    −
                  </button>
                  <span>{children}</span>
                  <button
                    className="border rounded-full w-8 h-8 flex items-center justify-center text-lg"
                    onClick={() => setChildren(children + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Pets */}
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={withPets}
                  onChange={() => setWithPets((v) => !v)}
                />
                <div>
                  <div className="font-medium">I am traveling with pets</div>
                  <div className="text-sm text-gray-500">
                    If checked, only properties that allow pets will be shown
                  </div>
                </div>
              </div>

              {/* Done button */}
              <button
                onClick={() => setTravelerOpen(false)}
                className="bg-blue-600 text-white px-6 py-2 rounded-full mt-2 float-right hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Search button */}
        <button
          onClick={() => {
            alert(
              `Searching ${location || "Anywhere"} ${
                flexibleConfig
                  ? formatFlexibleSummary(flexibleConfig)
                  : startDate && endDate
                  ? `${startDate.toLocaleDateString()} → ${endDate.toLocaleDateString()}`
                  : ""
              } for ${adults + children} traveler(s)${
                withPets ? " with pets" : ""
              }`
            );
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Date Picker Modal */}
      {showDateModal && (
        <DateModal
          initialRange={startDate && endDate ? { from: startDate, to: endDate } : undefined}
          onClose={() => setShowDateModal(false)}
          onApply={(result) => {
            if (result.type === "calendar") {
              const { from, to } = result;
              if (from && to) {
                setStartDate(from);
                setEndDate(to);
                setFlexibleConfig(null);
              }
            } else if (result.type === "flexible") {
              setFlexibleConfig(result.config);
              setStartDate(null);
              setEndDate(null);
            }
          }}
        />
      )}
    </div>
  );
};

export default Hero;
