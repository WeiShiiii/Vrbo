import { useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import FlexibleDatesPanel from "./FlexibleDatesPanel";

const DateModal = ({ initialRange, onClose, onApply }) => {
    const [tab, setTab] = useState("calendar"); // "calendar" | "flexible"
    const [range, setRange] = useState(initialRange || { from: undefined, to: undefined });
    const [flexibleConfig, setFlexibleConfig] = useState({
        length: { label: "1 night", value: 1 },
        mustIncludeWeekend: false,
        months: [],
    });

    // Keep local range in sync if parent updates initialRange
    useEffect(() => {
        if (initialRange) {
            setRange(initialRange);
        }
    }, [initialRange]);

    const handleDoneCalendar = () => {
        if (range.from && range.to) {
            onApply({
                type: "calendar",
                from: range.from,
                to: range.to,
            });
        }
        onClose();
    };

    const handleDoneFlexible = (cfg) => {
        setFlexibleConfig(cfg);
        onApply({
            type: "flexible",
            config: cfg,
        });
        onClose();
    };

    const handleClearFlexible = () => {
        setFlexibleConfig({
            length: { label: "1 night", value: 1 },
            mustIncludeWeekend: false,
            months: [],
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/30">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b">
                    <button
                        className={`flex-1 py-4 text-center font-semibold transition ${tab === "calendar"
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-600"
                            }`}
                        onClick={() => setTab("calendar")}
                    >
                        Calendar
                    </button>
                    <button
                        className={`flex-1 py-4 text-center font-semibold transition ${tab === "flexible"
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-600"
                            }`}
                        onClick={() => setTab("flexible")}
                    >
                        Flexible dates
                    </button>
                </div>

                <div className="p-6 text-gray-900 relative">
                    {tab === "calendar" && (
                        <>
                            <div className="mb-4 text-xl font-semibold">Select your dates</div>
                            <div className="bg-white rounded-lg p-4">
                                <DayPicker
                                    mode="range"
                                    selected={range}
                                    onSelect={setRange}
                                    numberOfMonths={2}
                                    className="text-gray-900"
                                    // You can further customize via modifiersClassNames or custom CSS if needed
                                    // Example minimal style overrides to ensure visibility:
                                    styles={{
                                        caption: { color: "#1f2d3d" }, // month title
                                        day: { color: "#1f2d3d" }, // day numbers
                                    }}
                                />
                            </div>
                            <div className="mt-6 flex justify-between items-center">
                                <button
                                    onClick={() => setRange({ from: undefined, to: undefined })}
                                    className="text-blue-600 font-medium hover:underline"
                                >
                                    Clear
                                </button>
                                <button
                                    onClick={handleDoneCalendar}
                                    className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-700"
                                >
                                    Done
                                </button>
                            </div>
                        </>
                    )}

                    {tab === "flexible" && (
                        <FlexibleDatesPanel
                            initial={flexibleConfig}
                            onClear={handleClearFlexible}
                            onDone={handleDoneFlexible}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default DateModal;
