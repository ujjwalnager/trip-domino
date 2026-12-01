import React, { useState, useEffect, useMemo } from "react";
import {
  Plane,
  Hotel,
  Train,
  Bus,
  Calendar,
  MapPin,
  Clock,
  CloudRain,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  RotateCcw,
  Users,
  Wallet,
  Sparkles,
  ArrowLeftRight,
  Search,
  Copy,
  Check,
  Edit3,
  X,
  Compass,
  ShieldCheck,
  Receipt,
  Ticket,
} from "lucide-react";

const STORAGE_KEY = "trip_domino_mmt_v2";

const PRESET_DESTINATIONS = {
  Manali: {
    tagline: "Snow peaks, riverside cafes & Himalayan trails",
    stays: [
      { id: "m-s1", name: "Zostel Old Manali", type: "Hostel", pricePerNight: 850, rating: 4.6, perks: "Mountain view, Cafe, Wi-Fi" },
      { id: "m-s2", name: "Snow Valley Resorts", type: "Hotel", pricePerNight: 2800, rating: 4.4, perks: "Breakfast included, Balcony" },
      { id: "m-s3", name: "Span Resort & Spa", type: "Luxury", pricePerNight: 7500, rating: 4.8, perks: "Riverside cottages, Heated pool" },
    ],
    transports: [
      { id: "m-t1", mode: "Bus", name: "HRTC Volvo AC Semi-Sleeper", price: 1200, duration: "12h 30m" },
      { id: "m-t2", mode: "Train", name: "Kalka Shatabdi + Cab Share", price: 2100, duration: "11h 00m" },
      { id: "m-t3", mode: "Flight", name: "IndiGo to Bhuntar + Cab", price: 6200, duration: "3h 30m" },
    ],
    activities: [
      { id: "a1", day: 1, title: "Hadimba Devi Temple & Cedar Forest", start: "10:00", end: "12:00", category: "Sightseeing", outdoor: true, indoorAlt: "Himalayan Culture & Folk Art Museum", done: false },
      { id: "a2", day: 1, title: "Lunch at Cafe 1947 (Riverside)", start: "13:00", end: "14:30", category: "Food", outdoor: false, indoorAlt: "Dylan's Toasted & Roasted Coffee House", done: false },
      { id: "a3", day: 1, title: "Mall Road & Tibetan Market Walk", start: "16:00", end: "18:30", category: "Explore", outdoor: true, indoorAlt: "Manali Handicrafts Emporium", done: false },
      { id: "a4", day: 2, title: "Solang Valley Adventure & Ropeway", start: "09:30", end: "13:30", category: "Adventure", outdoor: true, indoorAlt: "Old Manali Board Game Lounge & Cafe", done: false },
      { id: "a5", day: 2, title: "Atal Tunnel & Sissu Waterfall", start: "14:30", end: "17:30", category: "Sightseeing", outdoor: true, indoorAlt: "Vashisht Hot Water Springs (Covered)", done: false },
    ],
  },
  Goa: {
    tagline: "Golden beaches, forts & sunset shacks",
    stays: [
      { id: "g-s1", name: "The Hosteller Anjuna", type: "Hostel", pricePerNight: 900, rating: 4.5, perks: "Pool, Social nights, Wi-Fi" },
      { id: "g-s2", name: "BloomRooms Calangute", type: "Hotel", pricePerNight: 3200, rating: 4.5, perks: "Near beach, Breakfast" },
      { id: "g-s3", name: "Taj Fort Aguada Resort", type: "Luxury", pricePerNight: 11500, rating: 4.9, perks: "Sea view villas, Private beach" },
    ],
    transports: [
      { id: "g-t1", mode: "Train", name: "Goa Express (3A AC)", price: 1650, duration: "24h 00m" },
      { id: "g-t2", mode: "Bus", name: "Sleeper AC Coach", price: 1900, duration: "16h 00m" },
      { id: "g-t3", mode: "Flight", name: "Akasa Air Direct to GOX", price: 4800, duration: "2h 30m" },
    ],
    activities: [
      { id: "ga1", day: 1, title: "Chapora Fort & Vagator Cliff", start: "10:00", end: "12:30", category: "Sightseeing", outdoor: true, indoorAlt: "Museum of Goa (MOG)", done: false },
      { id: "ga2", day: 1, title: "Anjuna Beach Shack Sunset", start: "16:30", end: "19:00", category: "Explore", outdoor: true, indoorAlt: "Artjuna Indoor Courtyard Cafe", done: false },
      { id: "ga3", day: 2, title: "Old Goa Churches & Fontainhas", start: "10:00", end: "13:30", category: "Sightseeing", outdoor: true, indoorAlt: "Basilica of Bom Jesus & Heritage Gallery", done: false },
    ],
  },
  Rishikesh: {
    tagline: "Ganga aarti, river rafting & cliff cafes",
    stays: [
      { id: "r-s1", name: "Moustache Hostel Tapovan", type: "Hostel", pricePerNight: 700, rating: 4.6, perks: "Rooftop yoga, Cafe" },
      { id: "r-s2", name: "Divine Resort & Spa", type: "Hotel", pricePerNight: 3400, rating: 4.5, perks: "Ganga view, Breakfast" },
      { id: "r-s3", name: "Aloha on the Ganges", type: "Luxury", pricePerNight: 8200, rating: 4.8, perks: "Infinity pool, Private ghat" },
    ],
    transports: [
      { id: "r-t1", mode: "Bus", name: "UPSRTC / Zingbus AC", price: 650, duration: "5h 30m" },
      { id: "r-t2", mode: "Train", name: "Nanda Devi AC Express", price: 950, duration: "4h 45m" },
      { id: "r-t3", mode: "Flight", name: "Flight to Dehradun + Cab", price: 4200, duration: "2h 15m" },
    ],
    activities: [
      { id: "ra1", day: 1, title: "16km Ganga River Rafting", start: "09:30", end: "12:30", category: "Adventure", outdoor: true, indoorAlt: "Beatles Ashram Art Gallery & Cafe", done: false },
      { id: "ra2", day: 1, title: "Triveni Ghat Evening Ganga Aarti", start: "17:30", end: "19:00", category: "Sightseeing", outdoor: true, indoorAlt: "Parmarth Niketan Covered Hall", done: false },
      { id: "ra3", day: 2, title: "Neer Garh Waterfall Trek", start: "10:00", end: "13:00", category: "Adventure", outdoor: true, indoorAlt: "Little Buddha Cafe (Indoor Deck)", done: false },
    ],
  },
  Jaipur: {
    tagline: "Royal forts, pink bazaars & Rajasthani food",
    stays: [
      { id: "j-s1", name: "Zostel Jaipur", type: "Hostel", pricePerNight: 750, rating: 4.5, perks: "Central location, Rooftop" },
      { id: "j-s2", name: "Pearl Palace Heritage", type: "Hotel", pricePerNight: 2600, rating: 4.7, perks: "Heritage rooms, Rooftop dining" },
      { id: "j-s3", name: "Rambagh Palace", type: "Luxury", pricePerNight: 14000, rating: 4.9, perks: "Royal suites, Heritage gardens" },
    ],
    transports: [
      { id: "j-t1", mode: "Train", name: "Vande Bharat Express (CC)", price: 1050, duration: "4h 15m" },
      { id: "j-t2", mode: "Bus", name: "NeuGo Electric AC Bus", price: 700, duration: "5h 30m" },
      { id: "j-t3", mode: "Flight", name: "Direct Flight to JAI", price: 3800, duration: "1h 10m" },
    ],
    activities: [
      { id: "ja1", day: 1, title: "Amer Fort & Sheesh Mahal", start: "09:30", end: "12:30", category: "Sightseeing", outdoor: true, indoorAlt: "Albert Hall Museum", done: false },
      { id: "ja2", day: 1, title: "Hawa Mahal & Johari Bazaar", start: "15:00", end: "18:00", category: "Explore", outdoor: true, indoorAlt: "City Palace Indoor Galleries", done: false },
      { id: "ja3", day: 2, title: "Nahargarh Fort Sunset View", start: "16:30", end: "19:00", category: "Sightseeing", outdoor: true, indoorAlt: "Chokhi Dhani Covered Dining", done: false },
    ],
  },
};

const toMinutes = (timeStr) => {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
};

const fromMinutes = (mins) => {
  const clamped = ((mins % 1440) + 1440) % 1440;
  const h = String(Math.floor(clamped / 60)).padStart(2, "0");
  const m = String(clamped % 60).padStart(2, "0");
  return `${h}:${m}`;
};

const buildCustomCityData = (cityName) => ({
  tagline: `Custom itinerary, stays & smart schedule for ${cityName}`,
  stays: [
    { id: `${cityName}-s1`, name: `${cityName} Backpacker Hostel`, type: "Hostel", pricePerNight: 800, rating: 4.4, perks: "Shared lounge, Free Wi-Fi" },
    { id: `${cityName}-s2`, name: `${cityName} Central Boutique Hotel`, type: "Hotel", pricePerNight: 2700, rating: 4.5, perks: "Breakfast included, AC" },
    { id: `${cityName}-s3`, name: `Grand ${cityName} Resort & Spa`, type: "Luxury", pricePerNight: 7800, rating: 4.8, perks: "Pool, Fine dining, Spa" },
  ],
  transports: [
    { id: `${cityName}-t1`, mode: "Train", name: `Express Train to ${cityName} (3A)`, price: 1100, duration: "9h 30m" },
    { id: `${cityName}-t2`, mode: "Bus", name: `AC Volvo Sleeper to ${cityName}`, price: 950, duration: "10h 00m" },
    { id: `${cityName}-t3`, mode: "Flight", name: `Direct Flight to ${cityName}`, price: 4900, duration: "2h 00m" },
  ],
  activities: [
    { id: `${cityName}-a1`, day: 1, title: `${cityName} City Landmark & Heritage Walk`, start: "10:00", end: "12:30", category: "Sightseeing", outdoor: true, indoorAlt: `${cityName} Local History Museum`, done: false },
    { id: `${cityName}-a2`, day: 1, title: `Local Cuisine Lunch at ${cityName} Market`, start: "13:00", end: "14:30", category: "Food", outdoor: false, indoorAlt: `${cityName} Artisan Indoor Cafe`, done: false },
    { id: `${cityName}-a3`, day: 1, title: `Sunset Viewpoint & Evening Bazaar`, start: "16:30", end: "19:00", category: "Explore", outdoor: true, indoorAlt: `${cityName} Cultural Emporium`, done: false },
    { id: `${cityName}-a4`, day: 2, title: `${cityName} Scenic Nature & Adventure Spot`, start: "09:30", end: "13:00", category: "Adventure", outdoor: true, indoorAlt: `${cityName} Indoor Activity Lounge`, done: false },
  ],
});

const createTripObject = (destination = "Manali", fromCity = "Delhi", days = 3, budget = 18000, travelers = ["Ujjwal", "Ishika", "Aarav", "Rohan"]) => {
  const cityData = PRESET_DESTINATIONS[destination] || buildCustomCityData(destination);
  return {
    id: `trip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: `${destination} Group Getaway`,
    fromCity,
    destination,
    startDate: "2026-12-20",
    days,
    budget,
    travelers,
    stays: cityData.stays,
    transports: cityData.transports,
    selectedStayId: cityData.stays[0].id,
    selectedTransportId: cityData.transports[0].id,
    activities: cityData.activities,
    rainAlert: false,
    expenses: [
      { id: "e1", title: "Snacks & Local Transit", amount: 1200, paidBy: travelers[0] || "Ujjwal" },
    ],
  };
};

export default function App() {
  const [trips, setTrips] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [createTripObject("Manali")];
  });

  const [activeTripId, setActiveTripId] = useState(() => trips[0]?.id);
  const [activeTab, setActiveTab] = useState("packages");
  const [searchTo, setSearchTo] = useState("");
  const [searchFrom, setSearchFrom] = useState("Delhi");
  const [selectedDay, setSelectedDay] = useState(1);
  const [staySort, setStaySort] = useState("price-asc");
  const [transportFilter, setTransportFilter] = useState("All");
  const [historyStack, setHistoryStack] = useState([]);
  const [copied, setCopied] = useState(false);

  // Modals
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [actForm, setActForm] = useState({ title: "", start: "10:00", end: "11:30", category: "Sightseeing", outdoor: true, indoorAlt: "" });

  const [showCustomStayModal, setShowCustomStayModal] = useState(false);
  const [stayForm, setStayForm] = useState({ name: "", type: "Hostel", pricePerNight: 1200, perks: "Wi-Fi, Great Location" });

  const [showCustomTransportModal, setShowCustomTransportModal] = useState(false);
  const [transForm, setTransForm] = useState({ mode: "Train", name: "", price: 1500, duration: "8h 00m" });

  const [newTraveler, setNewTraveler] = useState("");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "", paidBy: "" });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    } catch (e) {}
  }, [trips]);

  const activeTrip = useMemo(() => trips.find((t) => t.id === activeTripId) || trips[0], [trips, activeTripId]);

  const updateActiveTrip = (updater) => {
    setTrips((prev) =>
      prev.map((t) => (t.id === activeTrip.id ? (typeof updater === "function" ? updater(t) : { ...t, ...updater }) : t))
    );
  };

  const selectedStay = activeTrip.stays.find((s) => s.id === activeTrip.selectedStayId) || activeTrip.stays[0];
  const selectedTransport = activeTrip.transports.find((t) => t.id === activeTrip.selectedTransportId) || activeTrip.transports[0];

  const nights = Math.max(1, activeTrip.days - 1);
  const travelerCount = Math.max(1, activeTrip.travelers.length);
  const stayTotal = (selectedStay?.pricePerNight || 0) * nights * Math.ceil(travelerCount / 2);
  const transportTotal = (selectedTransport?.price || 0) * travelerCount;
  const extraExpensesTotal = activeTrip.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const grandTotal = stayTotal + transportTotal + extraExpensesTotal;
  const perPerson = Math.round(grandTotal / travelerCount);
  const isOverBudget = grandTotal > activeTrip.budget;

  // Handle Destination Search / Custom City Creation
  const handleSearchDestination = (cityInput) => {
    const cleanCity = (cityInput || searchTo).trim();
    if (!cleanCity) return;
    const formatted = cleanCity.charAt(0).toUpperCase() + cleanCity.slice(1);
    const newTrip = createTripObject(formatted, searchFrom || activeTrip.fromCity, activeTrip.days, activeTrip.budget, activeTrip.travelers);
    setTrips((prev) => [newTrip, ...prev]);
    setActiveTripId(newTrip.id);
    setSearchTo("");
    setSelectedDay(1);
    setActiveTab("packages");
  };

  // Apply Package Tier
  const applyPackageTier = (tierIndex) => {
    const sortedStays = [...activeTrip.stays].sort((a, b) => a.pricePerNight - b.pricePerNight);
    const sortedTrans = [...activeTrip.transports].sort((a, b) => a.price - b.price);
    const stayPick = sortedStays[Math.min(tierIndex, sortedStays.length - 1)];
    const transPick = sortedTrans[Math.min(tierIndex, sortedTrans.length - 1)];
    updateActiveTrip({
      selectedStayId: stayPick?.id || activeTrip.selectedStayId,
      selectedTransportId: transPick?.id || activeTrip.selectedTransportId,
    });
  };

  // Domino Auto-Shift Engine
  const triggerDominoShift = (activityId, delayMinutes) => {
    setHistoryStack((prev) => [...prev, activeTrip.activities]);
    const dayActs = activeTrip.activities
      .filter((a) => a.day === selectedDay)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

    const idx = dayActs.findIndex((a) => a.id === activityId);
    if (idx === -1) return;

    const shiftedIds = new Set(dayActs.slice(idx).map((a) => a.id));
    const updated = activeTrip.activities.map((act) => {
      if (!shiftedIds.has(act.id)) return act;
      return {
        ...act,
        start: fromMinutes(toMinutes(act.start) + delayMinutes),
        end: fromMinutes(toMinutes(act.end) + delayMinutes),
        shifted: true,
      };
    });
    updateActiveTrip({ activities: updated });
  };

  const undoLastShift = () => {
    if (historyStack.length === 0) return;
    const previous = historyStack[historyStack.length - 1];
    setHistoryStack((prev) => prev.slice(0, -1));
    updateActiveTrip({ activities: previous });
  };

  const smartSwapIndoor = (activityId) => {
    setHistoryStack((prev) => [...prev, activeTrip.activities]);
    updateActiveTrip({
      activities: activeTrip.activities.map((a) =>
        a.id === activityId
          ? {
              ...a,
              title: a.indoorAlt || `Indoor Alternative (${a.title})`,
              outdoor: false,
              swapped: true,
            }
          : a
      ),
    });
  };

  const saveActivity = (e) => {
    e.preventDefault();
    if (!actForm.title.trim()) return;
    if (toMinutes(actForm.end) <= toMinutes(actForm.start)) {
      alert("End time must be after Start time.");
      return;
    }
    if (editingActivity) {
      updateActiveTrip({
        activities: activeTrip.activities.map((a) => (a.id === editingActivity.id ? { ...a, ...actForm } : a)),
      });
    } else {
      updateActiveTrip({
        activities: [
          ...activeTrip.activities,
          {
            id: `act-${Date.now()}`,
            day: selectedDay,
            ...actForm,
            indoorAlt: actForm.indoorAlt || "Nearby Indoor Cafe & Lounge",
            done: false,
          },
        ],
      });
    }
    setShowActivityModal(false);
    setEditingActivity(null);
  };

  const addCustomStay = (e) => {
    e.preventDefault();
    if (!stayForm.name.trim()) return;
    const newStay = {
      id: `custom-stay-${Date.now()}`,
      name: stayForm.name.trim(),
      type: stayForm.type,
      pricePerNight: Number(stayForm.pricePerNight) || 1000,
      rating: 4.5,
      perks: stayForm.perks || "Custom Stay",
    };
    updateActiveTrip({
      stays: [newStay, ...activeTrip.stays],
      selectedStayId: newStay.id,
    });
    setStayForm({ name: "", type: "Hostel", pricePerNight: 1200, perks: "Wi-Fi, Great Location" });
    setShowCustomStayModal(false);
  };

  const addCustomTransport = (e) => {
    e.preventDefault();
    if (!transForm.name.trim()) return;
    const newTrans = {
      id: `custom-trans-${Date.now()}`,
      mode: transForm.mode,
      name: transForm.name.trim(),
      price: Number(transForm.price) || 1000,
      duration: transForm.duration || "6h 00m",
    };
    updateActiveTrip({
      transports: [newTrans, ...activeTrip.transports],
      selectedTransportId: newTrans.id,
    });
    setTransForm({ mode: "Train", name: "", price: 1500, duration: "8h 00m" });
    setShowCustomTransportModal(false);
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!expenseForm.title.trim() || !expenseForm.amount) return;
    const paidBy = expenseForm.paidBy || activeTrip.travelers[0] || "Ujjwal";
    updateActiveTrip({
      expenses: [
        ...activeTrip.expenses,
        { id: `exp-${Date.now()}`, title: expenseForm.title.trim(), amount: Number(expenseForm.amount), paidBy },
      ],
    });
    setExpenseForm({ title: "", amount: "", paidBy });
  };

  // Who Owes Whom Calculation
  const settlements = useMemo(() => {
    const balances = {};
    activeTrip.travelers.forEach((t) => (balances[t] = 0));
    const total = activeTrip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const share = total / travelerCount;

    activeTrip.expenses.forEach((e) => {
      if (balances[e.paidBy] !== undefined) {
        balances[e.paidBy] += Number(e.amount || 0);
      }
    });

    const debtors = [];
    const creditors = [];
    Object.entries(balances).forEach(([person, paid]) => {
      const diff = Math.round(paid - share);
      if (diff < -1) debtors.push({ person, amount: -diff });
      else if (diff > 1) creditors.push({ person, amount: diff });
    });

    const result = [];
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(debtors[i].amount, creditors[j].amount);
      result.push({ from: debtors[i].person, to: creditors[j].person, amount: pay });
      debtors[i].amount -= pay;
      creditors[j].amount -= pay;
      if (debtors[i].amount === 0) i++;
      if (creditors[j].amount === 0) j++;
    }
    return result;
  }, [activeTrip.expenses, activeTrip.travelers, travelerCount]);

  const copySummary = () => {
    const text = `Trip Domino Pass: ${activeTrip.title}\nRoute: ${activeTrip.fromCity} -> ${activeTrip.destination} (${activeTrip.days} Days)\nStay: ${selectedStay?.name} (₹${selectedStay?.pricePerNight}/night)\nTransport: ${selectedTransport?.name} (₹${selectedTransport?.price})\nEstimated Total: ₹${grandTotal.toLocaleString("en-IN")} (₹${perPerson.toLocaleString("en-IN")}/person)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dayActivities = activeTrip.activities
    .filter((a) => a.day === selectedDay)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

  const sortedStays = [...activeTrip.stays].sort((a, b) =>
    staySort === "price-asc" ? a.pricePerNight - b.pricePerNight : b.pricePerNight - a.pricePerNight
  );

  const filteredTransports = activeTrip.transports.filter((t) => transportFilter === "All" || t.mode === transportFilter);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-28 font-sans">
      {/* Top MakeMyTrip-Inspired Deep Navy Hero Header */}
      <header className="bg-gradient-to-b from-[#051322] via-[#0c2749] to-[#15457b] text-white pt-4 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Navbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight leading-none">
                  Trip<span className="text-sky-400">Domino</span>
                </h1>
                <p className="text-[11px] text-sky-200/80">Smart Travel & Auto-Shift Planner</p>
              </div>
            </div>

            {/* Saved Trips Switcher */}
            <div className="flex items-center gap-2">
              <select
                value={activeTrip.id}
                onChange={(e) => {
                  setActiveTripId(e.target.value);
                  setSelectedDay(1);
                }}
                className="bg-white/10 border border-white/20 text-white text-sm rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-sky-400"
              >
                {trips.map((t) => (
                  <option key={t.id} value={t.id} className="text-slate-900">
                    My Saved Trips: {t.destination} ({t.days}D)
                  </option>
                ))}
              </select>
              <button
                onClick={() => handleSearchDestination("Ladakh")}
                className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> New Trip
              </button>
            </div>
          </div>

          {/* Search Widget Card */}
          <div className="bg-white text-slate-900 rounded-2xl shadow-xl p-4 md:p-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-3">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">From City</label>
                <input
                  value={searchFrom}
                  onChange={(e) => {
                    setSearchFrom(e.target.value);
                    updateActiveTrip({ fromCity: e.target.value });
                  }}
                  placeholder="e.g. Delhi"
                  className="w-full mt-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-4">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                  To Any Destination (Custom)
                </label>
                <div className="relative mt-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchDestination(searchTo)}
                    placeholder={`Current: ${activeTrip.destination} (Type any city...)`}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Duration (Days)</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={activeTrip.days}
                  onChange={(e) => updateActiveTrip({ days: Math.max(1, Math.min(10, Number(e.target.value) || 1)) })}
                  className="w-full mt-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Budget (₹)</label>
                <input
                  type="number"
                  step={500}
                  value={activeTrip.budget}
                  onChange={(e) => updateActiveTrip({ budget: Number(e.target.value) || 0 })}
                  className="w-full mt-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>

              <div className="md:col-span-1">
                <button
                  onClick={() => handleSearchDestination(searchTo || activeTrip.destination)}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold rounded-xl shadow-md transition flex items-center justify-center"
                  title="Plan Trip"
                >
                  GO
                </button>
              </div>
            </div>

            {/* Quick Destination Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-500">Quick Destinations:</span>
              {Object.keys(PRESET_DESTINATIONS).map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearchDestination(city)}
                  className={`text-xs px-3 py-1 rounded-full font-semibold transition ${
                    activeTrip.destination === city
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {city}
                </button>
              ))}
              {searchTo.trim() && (
                <button
                  onClick={() => handleSearchDestination(searchTo)}
                  className="text-xs px-3 py-1 rounded-full font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  + Plan Custom Trip to "{searchTo.trim()}"
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Floating Category Navigation Tabs */}
      <div className="max-w-6xl mx-auto px-4 -mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-2 flex flex-wrap justify-between gap-2 border border-slate-200/80">
          {[
            { id: "packages", label: "Holiday Packages", icon: Sparkles },
            { id: "stays", label: "Stays & Hostels", icon: Hotel },
            { id: "transport", label: "Transport", icon: Train },
            { id: "planner", label: "Domino Planner", icon: Calendar },
            { id: "pass", label: "Trip Pass & Split", icon: Ticket },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition ${
                  active
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Workspace */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        {/* TAB 1: HOLIDAY PACKAGES */}
        {activeTab === "packages" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {activeTrip.destination} Curated Packages
                </h2>
                <p className="text-sm text-slate-500">
                  Pick a ready-made budget tier or customize your stay & transport individually.
                </p>
              </div>
              <div className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                {activeTrip.fromCity} → {activeTrip.destination} • {activeTrip.days} Days • {travelerCount} Travelers
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { name: "Budget Saver", badge: "Lowest Price", desc: "Best hostel + economical travel", idx: 0, accent: "border-emerald-500" },
                { name: "Best Value", badge: "Most Popular", desc: "3-Star comfort hotel + smooth transit", idx: 1, accent: "border-blue-600" },
                { name: "Luxury Escape", badge: "Premium", desc: "Top resort + fastest flight/cab", idx: 2, accent: "border-amber-500" },
              ].map((tier) => {
                const sList = [...activeTrip.stays].sort((a, b) => a.pricePerNight - b.pricePerNight);
                const tList = [...activeTrip.transports].sort((a, b) => a.price - b.price);
                const st = sList[Math.min(tier.idx, sList.length - 1)];
                const tr = tList[Math.min(tier.idx, tList.length - 1)];
                const estTotal =
                  (st?.pricePerNight || 0) * nights * Math.ceil(travelerCount / 2) +
                  (tr?.price || 0) * travelerCount;
                const isSelected = activeTrip.selectedStayId === st?.id && activeTrip.selectedTransportId === tr?.id;

                return (
                  <div
                    key={tier.name}
                    className={`bg-white rounded-2xl p-5 shadow-sm border-2 transition ${
                      isSelected ? `${tier.accent} shadow-md` : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                        {tier.badge}
                      </span>
                      {isSelected && (
                        <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Selected
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">{tier.name}</h3>
                    <p className="text-xs text-slate-500 mb-4">{tier.desc}</p>

                    <div className="space-y-2.5 text-sm bg-slate-50 p-3.5 rounded-xl mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 flex items-center gap-1.5">
                          <Hotel className="w-4 h-4 text-blue-600" /> Stay:
                        </span>
                        <span className="font-bold text-slate-800 text-right">{st?.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 flex items-center gap-1.5">
                          <Train className="w-4 h-4 text-blue-600" /> Transit:
                        </span>
                        <span className="font-bold text-slate-800 text-right">{tr?.name}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <p className="text-xs text-slate-500">Total for {travelerCount} travelers</p>
                        <p className="text-2xl font-extrabold text-slate-900">₹{estTotal.toLocaleString("en-IN")}</p>
                      </div>
                      <p className="text-xs font-semibold text-slate-500">
                        ₹{Math.round(estTotal / travelerCount).toLocaleString("en-IN")}/person
                      </p>
                    </div>

                    <button
                      onClick={() => applyPackageTier(tier.idx)}
                      className={`w-full py-2.5 rounded-xl font-bold text-sm transition ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {isSelected ? "Active Package" : `Select ${tier.name}`}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ArrowLeftRight className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-blue-900 font-medium">
                  Want a different hostel or train inside this package? Swap them anytime in 1 click.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab("stays")}
                  className="bg-white text-blue-700 border border-blue-300 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-100"
                >
                  Change Stay
                </button>
                <button
                  onClick={() => setActiveTab("transport")}
                  className="bg-white text-blue-700 border border-blue-300 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-100"
                >
                  Change Transport
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STAYS & HOSTELS */}
        {activeTab === "stays" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold">Stays & Hostels in {activeTrip.destination}</h2>
                <p className="text-sm text-slate-500">Compare prices per night or add your own custom hotel/hostel.</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={staySort}
                  onChange={(e) => setStaySort(e.target.value)}
                  className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                >
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <button
                  onClick={() => setShowCustomStayModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Custom Stay
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sortedStays.map((stay) => {
                const selected = activeTrip.selectedStayId === stay.id;
                return (
                  <div
                    key={stay.id}
                    className={`bg-white rounded-2xl p-5 border-2 transition ${
                      selected ? "border-blue-600 shadow-md" : "border-slate-200"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        {stay.type}
                      </span>
                      <span className="text-xs font-bold text-amber-600">★ {stay.rating}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">{stay.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 mb-4">{stay.perks}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <div>
                        <span className="text-xl font-extrabold text-slate-900">₹{stay.pricePerNight}</span>
                        <span className="text-xs text-slate-500"> / night</span>
                      </div>
                      <button
                        onClick={() => updateActiveTrip({ selectedStayId: stay.id })}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                          selected ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-blue-600 text-white"
                        }`}
                      >
                        {selected ? "Selected" : "Select Stay"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: TRANSPORT */}
        {activeTab === "transport" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold">
                  Transport: {activeTrip.fromCity} → {activeTrip.destination}
                </h2>
                <p className="text-sm text-slate-500">Filter by Bus, Train, or Flight—or enter your own ticket price.</p>
              </div>
              <div className="flex items-center gap-2">
                {["All", "Bus", "Train", "Flight"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTransportFilter(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                      transportFilter === m ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {m}
                  </button>
                ))}
                <button
                  onClick={() => setShowCustomTransportModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Custom Transport
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTransports.map((tr) => {
                const selected = activeTrip.selectedTransportId === tr.id;
                return (
                  <div
                    key={tr.id}
                    className={`bg-white rounded-2xl p-4 border-2 flex flex-wrap items-center justify-between gap-4 ${
                      selected ? "border-blue-600 shadow-md" : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        {tr.mode === "Flight" ? <Plane className="w-5 h-5" /> : tr.mode === "Bus" ? <Bus className="w-5 h-5" /> : <Train className="w-5 h-5" />}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          {tr.mode}
                        </span>
                        <h3 className="font-extrabold text-slate-900 mt-0.5">{tr.name}</h3>
                        <p className="text-xs text-slate-500">Duration: {tr.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-extrabold text-slate-900">₹{tr.price}</p>
                        <p className="text-[11px] text-slate-500">per person</p>
                      </div>
                      <button
                        onClick={() => updateActiveTrip({ selectedTransportId: tr.id })}
                        className={`px-4 py-2 rounded-xl text-xs font-bold ${
                          selected ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-blue-600 text-white"
                        }`}
                      >
                        {selected ? "Selected" : "Select Ticket"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: DOMINO PLANNER (START–END TIME + AUTO SHIFT) */}
        {activeTab === "planner" && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto">
                {Array.from({ length: activeTrip.days }, (_, i) => i + 1).map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                      selectedDay === d ? "bg-blue-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Day {d}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => updateActiveTrip({ rainAlert: !activeTrip.rainAlert })}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                    activeTrip.rainAlert
                      ? "bg-amber-500 text-white shadow"
                      : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                  }`}
                >
                  <CloudRain className="w-4 h-4" />
                  {activeTrip.rainAlert ? "Rain Alert: ACTIVE" : "Simulate Rain Alert"}
                </button>

                {historyStack.length > 0 && (
                  <button
                    onClick={undoLastShift}
                    className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white flex items-center gap-1.5 hover:bg-slate-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Undo Last Shift
                  </button>
                )}

                <button
                  onClick={() => {
                    setEditingActivity(null);
                    setActForm({ title: "", start: "10:00", end: "11:30", category: "Sightseeing", outdoor: true, indoorAlt: "" });
                    setShowActivityModal(true);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Activity
                </button>
              </div>
            </div>

            {dayActivities.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-slate-300">
                <p className="text-slate-500 font-medium mb-3">No activities scheduled for Day {selectedDay} yet.</p>
                <button
                  onClick={() => setShowActivityModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold"
                >
                  + Add First Activity
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {dayActivities.map((act) => {
                  const hasRainConflict = activeTrip.rainAlert && act.outdoor;
                  const isLateNight = toMinutes(act.end) >= 21 * 60;

                  return (
                    <div
                      key={act.id}
                      className={`bg-white rounded-2xl p-4 border-2 transition ${
                        hasRainConflict
                          ? "border-amber-400 bg-amber-50/40"
                          : isLateNight
                          ? "border-rose-400 bg-rose-50/30"
                          : act.done
                          ? "border-emerald-200 opacity-75"
                          : "border-slate-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={act.done}
                            onChange={() =>
                              updateActiveTrip({
                                activities: activeTrip.activities.map((a) =>
                                  a.id === act.id ? { ...a, done: !a.done } : a
                                ),
                              })
                            }
                            className="mt-1.5 w-4 h-4 accent-blue-600 cursor-pointer"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                                <Clock className="w-3.5 h-3.5" /> {act.start} – {act.end}
                              </span>
                              <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                                {act.category}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {act.outdoor ? "Outdoor" : "Indoor"}
                              </span>
                              {act.shifted && (
                                <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                                  Auto-Shifted
                                </span>
                              )}
                            </div>

                            <h3 className={`text-base font-extrabold mt-1.5 ${act.done ? "line-through text-slate-400" : "text-slate-900"}`}>
                              {act.title}
                            </h3>

                            {hasRainConflict && (
                              <div className="mt-2 flex flex-wrap items-center gap-2 bg-amber-100/80 text-amber-900 px-3 py-2 rounded-xl text-xs font-semibold">
                                <AlertTriangle className="w-4 h-4 text-amber-600" />
                                Outdoor activity impacted by Rain Alert!
                                <button
                                  onClick={() => smartSwapIndoor(act.id)}
                                  className="ml-auto bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded-lg font-bold"
                                >
                                  Smart Swap to Indoor Alternative
                                </button>
                              </div>
                            )}

                            {isLateNight && (
                              <p className="mt-1.5 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" /> Late Schedule Conflict: Ends after 9:00 PM
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Domino Delay Controls */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            onClick={() => triggerDominoShift(act.id, 30)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100"
                          >
                            Running Late (+30m)
                          </button>
                          <button
                            onClick={() => triggerDominoShift(act.id, 60)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                          >
                            Major Delay (+1 Hr)
                          </button>
                          <button
                            onClick={() => {
                              setEditingActivity(act);
                              setActForm({
                                title: act.title,
                                start: act.start,
                                end: act.end,
                                category: act.category,
                                outdoor: act.outdoor,
                                indoorAlt: act.indoorAlt || "",
                              });
                              setShowActivityModal(true);
                            }}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                            title="Edit Activity"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              updateActiveTrip({
                                activities: activeTrip.activities.filter((a) => a.id !== act.id),
                              })
                            }
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: TRIP PASS & SPLIT */}
        {activeTab === "pass" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Digital Trip Pass */}
            <div className="lg:col-span-6 bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-[#0c2749] to-blue-600 text-white p-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-sky-200 font-bold">
                    Confirmed Trip Pass
                  </span>
                  <h2 className="text-2xl font-extrabold mt-0.5">{activeTrip.title}</h2>
                  <p className="text-xs text-sky-100 mt-1">
                    {activeTrip.fromCity} → {activeTrip.destination} • {activeTrip.days} Days
                  </p>
                </div>
                <ShieldCheck className="w-10 h-10 text-emerald-300" />
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-[11px] text-slate-500 font-bold uppercase">Selected Stay</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">{selectedStay?.name}</p>
                    <p className="text-xs text-slate-500">₹{selectedStay?.pricePerNight}/night × {nights} nights</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-[11px] text-slate-500 font-bold uppercase">Transport</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">{selectedTransport?.name}</p>
                    <p className="text-xs text-slate-500">₹{selectedTransport?.price} × {travelerCount} travelers</p>
                  </div>
                </div>

                {/* Travelers Manager */}
                <div className="border-t border-dashed border-slate-200 pt-4">
                  <p className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-blue-600" /> Travelers ({travelerCount})
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {activeTrip.travelers.map((person) => (
                      <span
                        key={person}
                        className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-bold"
                      >
                        {person}
                        {activeTrip.travelers.length > 1 && (
                          <button
                            onClick={() =>
                              updateActiveTrip({
                                travelers: activeTrip.travelers.filter((t) => t !== person),
                              })
                            }
                            className="hover:text-rose-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={newTraveler}
                      onChange={(e) => setNewTraveler(e.target.value)}
                      placeholder="Add friend name..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                    />
                    <button
                      onClick={() => {
                        if (!newTraveler.trim()) return;
                        updateActiveTrip({ travelers: [...activeTrip.travelers, newTraveler.trim()] });
                        setNewTraveler("");
                      }}
                      className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                <button
                  onClick={copySummary}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Trip Summary Copied!" : "Copy Trip Summary for WhatsApp"}
                </button>
              </div>
            </div>

            {/* Expense Split & Who Owes Whom */}
            <div className="lg:col-span-6 bg-white rounded-3xl shadow-md border border-slate-200 p-5 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-blue-600" /> Group Expense Split (₹ INR)
                </h3>
                <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                  Extra Spent: ₹{extraExpensesTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <form onSubmit={addExpense} className="grid grid-cols-12 gap-2">
                <input
                  value={expenseForm.title}
                  onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                  placeholder="Expense (e.g. Cafe Dinner)"
                  className="col-span-5 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
                <input
                  type="number"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  placeholder="₹ Amount"
                  className="col-span-3 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
                <select
                  value={expenseForm.paidBy || activeTrip.travelers[0]}
                  onChange={(e) => setExpenseForm({ ...expenseForm, paidBy: e.target.value })}
                  className="col-span-2 px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {activeTrip.travelers.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <button type="submit" className="col-span-2 bg-blue-600 text-white rounded-xl text-xs font-bold">
                  Add
                </button>
              </form>

              <div className="space-y-2 max-h-40 overflow-y-auto">
                {activeTrip.expenses.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{exp.title}</span>
                      <span className="text-slate-500"> • Paid by {exp.paidBy}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900">₹{exp.amount}</span>
                      <button
                        onClick={() =>
                          updateActiveTrip({ expenses: activeTrip.expenses.filter((e) => e.id !== exp.id) })
                        }
                        className="text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Who Owes Whom */}
              <div className="bg-slate-900 text-white rounded-2xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2.5 flex items-center gap-1.5">
                  <Wallet className="w-4 h-4" /> Who Owes Whom (Auto-Settled)
                </h4>
                {settlements.length === 0 ? (
                  <p className="text-xs text-slate-300">All expenses are evenly settled!</p>
                ) : (
                  <div className="space-y-2">
                    {settlements.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs bg-white/10 px-3 py-2 rounded-lg">
                        <span>
                          <strong>{s.from}</strong> pays <strong>{s.to}</strong>
                        </span>
                        <span className="font-extrabold text-emerald-400">₹{s.amount.toLocaleString("en-IN")}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Checkout / Budget Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 shadow-2xl px-4 py-3 z-40">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase text-slate-500">Estimated Trip Total</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-slate-900">₹{grandTotal.toLocaleString("en-IN")}</span>
                <span className="text-xs font-semibold text-slate-500">
                  (₹{perPerson.toLocaleString("en-IN")}/person)
                </span>
              </div>
            </div>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                isOverBudget ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {isOverBudget ? "Over Budget" : "Within Budget"}
            </span>
          </div>

          <button
            onClick={() => {
              const order = ["packages", "stays", "transport", "planner", "pass"];
              const next = order[(order.indexOf(activeTab) + 1) % order.length];
              setActiveTab(next);
            }}
            className="bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition"
          >
            {activeTab === "pass" ? "Back to Packages" : "Continue →"}
          </button>
        </div>
      </div>

      {/* Activity Modal */}
      {showActivityModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={saveActivity} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-lg">{editingActivity ? "Edit Activity" : `Add Activity (Day ${selectedDay})`}</h3>
              <button type="button" onClick={() => setShowActivityModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input
              required
              value={actForm.title}
              onChange={(e) => setActForm({ ...actForm, title: e.target.value })}
              placeholder="Activity Title"
              className="w-full px-3 py-2 border rounded-xl text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500">Start Time</label>
                <input
                  type="time"
                  required
                  value={actForm.start}
                  onChange={(e) => setActForm({ ...actForm, start: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-sm mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">End Time</label>
                <input
                  type="time"
                  required
                  value={actForm.end}
                  onChange={(e) => setActForm({ ...actForm, end: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-sm mt-1"
                />
              </div>
            </div>
            <input
              value={actForm.indoorAlt}
              onChange={(e) => setActForm({ ...actForm, indoorAlt: e.target.value })}
              placeholder="Indoor Rain Backup (Optional)"
              className="w-full px-3 py-2 border rounded-xl text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={actForm.outdoor}
                onChange={(e) => setActForm({ ...actForm, outdoor: e.target.checked })}
              />
              Outdoor Activity (Affected by Rain Alert)
            </label>
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm">
              Save Activity
            </button>
          </form>
        </div>
      )}

      {/* Custom Stay Modal */}
      {showCustomStayModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={addCustomStay} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-lg">Add Custom Stay / Hostel</h3>
              <button type="button" onClick={() => setShowCustomStayModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input
              required
              value={stayForm.name}
              onChange={(e) => setStayForm({ ...stayForm, name: e.target.value })}
              placeholder="Hotel or Hostel Name"
              className="w-full px-3 py-2 border rounded-xl text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={stayForm.type}
                onChange={(e) => setStayForm({ ...stayForm, type: e.target.value })}
                className="px-3 py-2 border rounded-xl text-sm"
              >
                <option value="Hostel">Hostel</option>
                <option value="Hotel">Hotel</option>
                <option value="Luxury">Luxury</option>
              </select>
              <input
                type="number"
                required
                value={stayForm.pricePerNight}
                onChange={(e) => setStayForm({ ...stayForm, pricePerNight: e.target.value })}
                placeholder="₹ Price / Night"
                className="px-3 py-2 border rounded-xl text-sm"
              />
            </div>
            <input
              value={stayForm.perks}
              onChange={(e) => setStayForm({ ...stayForm, perks: e.target.value })}
              placeholder="Amenities (e.g. Breakfast, Wi-Fi)"
              className="w-full px-3 py-2 border rounded-xl text-sm"
            />
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm">
              Save & Select Stay
            </button>
          </form>
        </div>
      )}

      {/* Custom Transport Modal */}
      {showCustomTransportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={addCustomTransport} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-lg">Add Custom Transport</h3>
              <button type="button" onClick={() => setShowCustomTransportModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <select
              value={transForm.mode}
              onChange={(e) => setTransForm({ ...transForm, mode: e.target.value })}
              className="w-full px-3 py-2 border rounded-xl text-sm"
            >
              <option value="Train">Train</option>
              <option value="Bus">Bus</option>
              <option value="Flight">Flight</option>
            </select>
            <input
              required
              value={transForm.name}
              onChange={(e) => setTransForm({ ...transForm, name: e.target.value })}
              placeholder="Train / Bus / Flight Name"
              className="w-full px-3 py-2 border rounded-xl text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                required
                value={transForm.price}
                onChange={(e) => setTransForm({ ...transForm, price: e.target.value })}
                placeholder="₹ Ticket Price"
                className="px-3 py-2 border rounded-xl text-sm"
              />
              <input
                value={transForm.duration}
                onChange={(e) => setTransForm({ ...transForm, duration: e.target.value })}
                placeholder="Duration (e.g. 6h 30m)"
                className="px-3 py-2 border rounded-xl text-sm"
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm">
              Save & Select Transport
            </button>
          </form>
        </div>
      )}
    </div>
  );
}