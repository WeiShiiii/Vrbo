import { useState, useMemo } from "react";

const LENGTH_OPTIONS = [
  { label: "1 night", value: 1 },
  { label: "2-3 nights", value: [2, 3] },
  { label: "4-5 nights", value: [4, 5] },
  { label: "1 week", value: 7 },
  { label: "2 weeks", value: 14 },
  { label: "1 month", value: 30 },
];

function generateMonths(start = new Date(), count = 12) {
  const months = [];
  const d = new Date(start.getFullYear(), start.getMonth(), 1);
  for (let i = 0; i < count; i++) {
    const monthName = d.toLocaleString("default", { month: "long" });
    const year = d.getFullYear();
    months.push({ monthName, year, key: `${monthName}-${year}`, date: new Date(d) });
    d.setMonth(d.getMonth() + 1);
  }
  return months;
}

const FlexibleDatesPanel = ({ onDone, onClear, initial }) => {
  const [selectedLength, setSelectedLength] = useState(initial?.length || LENGTH_OPTIONS[0]);
  const [mustIncludeWeekend, setMustIncludeWeekend] = useState(initial?.mustIncludeWeekend || false);
  const [selectedMonths, setSelectedMonths] = useState(new Set(initial?.months || []));
  const months = useMemo(() => generateMonths(new Date(), 12), []);

  const toggleMonth = (key) => {
    setSelectedMonths((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleClear = () => {
    setSelectedLength(LENGTH_OPTIONS[0]);
    setMustIncludeWeekend(false);
    setSelectedMonths(new Set());
    if (onClear) onClear();
  };

  const handleDone = () => {
    if (onDone) {
      onDone({
        length: selectedLength,
        mustIncludeWeekend,
        months: Array.from(selectedMonths),
      });
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-2">
        <div className="text-lg font-semibold mb-2">How long do you want to stay?</div>
        <div className="flex flex-wrap gap-3">
          {LENGTH_OPTIONS.map((opt) => {
            const isActive = selectedLength.label === opt.label;
            return (
              <button
                key={opt.label}
                onClick={() => setSelectedLength(opt)}
                className={`rounded-full px-5 py-2 text-sm font-medium border ${
                  isActive
                    ? "border-blue-600 bg-white text-blue-600 shadow"
                    : "border-gray-300 bg-white text-gray-700"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <input
            id="weekend-checkbox"
            type="checkbox"
            checked={mustIncludeWeekend}
            onChange={() => setMustIncludeWeekend((v) => !v)}
            className="h-4 w-4 accent-blue-600"
          />
          <label htmlFor="weekend-checkbox" className="text-sm font-medium text-gray-800">
            Must include weekend
          </label>
        </div>
      </div>

      <div className="my-6 border-t" />

      <div className="flex flex-col gap-2">
        <div className="text-lg font-semibold">When do you want to travel?</div>
        <div className="text-sm text-gray-600 mb-2">You can select more than one month.</div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {months.map((m) => {
            const key = m.key;
            const active = selectedMonths.has(key);
            return (
              <div
                key={key}
                onClick={() => toggleMonth(key)}
                className={`flex flex-col items-center justify-center gap-1 cursor-pointer rounded-lg border px-3 py-3 text-center text-sm font-medium ${
                  active
                    ? "border-blue-600 bg-blue-50 text-blue-800"
                    : "border-gray-300 bg-white text-gray-900"
                }`}
              >
                <div className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 flex-shrink-0 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <div>{m.monthName}</div>
                </div>
                <div className="text-xs text-gray-600">{m.year}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex justify-between items-center">
        <button onClick={handleClear} className="text-blue-600 font-medium hover:underline text-sm">
          Clear
        </button>
        <button
          onClick={handleDone}
          className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-700"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default FlexibleDatesPanel;
