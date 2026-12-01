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
  Zap,
  Sun,
  Briefcase,
  Printer,
  TrendingDown,
  Star,
  RefreshCw,
  Coffee,
  Umbrella,
  Flame,
} from "lucide-react";

const STORAGE_KEY = "trip_domino_pro_v3";

const PRESET_DESTINATIONS = {
  Manali: {
    tagline: "Snow peaks, riverside cafes & Himalayan trails",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    weather: "11°C • Misty Hills",
    bestFor: "Mountains & Adventure",
    stays: [
      { id: "m-s1", name: "Zostel Old Manali", type: "Hostel", pricePerNight: 850, rating: 4.6, perks: "Mountain view, Cafe, Wi-Fi", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80" },
      { id: "m-s2", name: "Snow Valley Resorts", type: "Hotel", pricePerNight: 2800, rating: 4.4, perks: "Breakfast included, Balcony", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
      { id: "m-s3", name: "Span Resort & Spa", type: "Luxury", pricePerNight: 7500, rating: 4.8, perks: "Riverside cottages, Heated pool", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
    ],
    transports: [
      { id: "m-t1", mode: "Bus", name: "HRTC Volvo AC Semi-Sleeper", price: 1200, duration: "12h 30m", tag: "Cheapest" },
      { id: "m-t2", mode: "Train", name: "Kalka Shatabdi + Cab Share", price: 2100, duration: "11h 00m", tag: "Balanced" },
      { id: "m-t3", mode: "Flight", name: "IndiGo to Bhuntar + Cab", price: 6200, duration: "3h 30m", tag: "Fastest" },
    ],
    activities: [
      { id: "a1", day: 1, title: "Hadimba Devi Temple & Cedar Forest", start: "10:00", end: "12:00", category: "Sightseeing", cost: 100, outdoor: true, indoorAlt: "Himalayan Culture & Folk Art Museum", done: false },
      { id: "a2", day: 1, title: "Lunch at Cafe 1947 (Riverside)", start: "12:45", end: "14:15", category: "Food", cost: 450, outdoor: false, indoorAlt: "Dylan's Toasted & Roasted Coffee House", done: false },
      { id: "a3", day: 1, title: "Mall Road & Tibetan Market Walk", start: "15:30", end: "18:00", category: "Explore", cost: 300, outdoor: true, indoorAlt: "Manali Handicrafts Emporium", done: false },
      { id: "a4", day: 2, title: "Solang Valley Adventure & Ropeway", start: "09:30", end: "13:30", category: "Adventure", cost: 1200, outdoor: true, indoorAlt: "Old Manali Board Game Lounge & Cafe", done: false },
      { id: "a5", day: 2, title: "Atal Tunnel & Sissu Waterfall", start: "14:30", end: "17:30", category: "Sightseeing", cost: 600, outdoor: true, indoorAlt: "Vashisht Hot Water Springs (Covered)", done: false },
      { id: "a6", day: 3, title: "Jogini Waterfall Morning Hike", start: "09:00", end: "12:00", category: "Adventure", cost: 0, outdoor: true, indoorAlt: "Lazy Dog Indoor Lounge", done: false },
    ],
    packing: ["Warm Jacket / Thermal", "Grip Trekking Shoes", "Power Bank", "ID Proof (Aadhaar)", "Cold Cream & Lip Balm"],
  },
  Goa: {
    tagline: "Golden beaches, Portuguese forts & sunset shacks",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    weather: "29°C • Sunny Coast",
    bestFor: "Beaches & Nightlife",
    stays: [
      { id: "g-s1", name: "The Hosteller Anjuna", type: "Hostel", pricePerNight: 900, rating: 4.5, perks: "Pool, Social nights, Wi-Fi", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
      { id: "g-s2", name: "BloomRooms Calangute", type: "Hotel", pricePerNight: 3200, rating: 4.5, perks: "Near beach, Breakfast", img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
      { id: "g-s3", name: "Taj Fort Aguada Resort", type: "Luxury", pricePerNight: 11500, rating: 4.9, perks: "Sea view villas, Private beach", img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80" },
    ],
    transports: [
      { id: "g-t1", mode: "Train", name: "Goa Express (3A AC)", price: 1650, duration: "24h 00m", tag: "Cheapest" },
      { id: "g-t2", mode: "Bus", name: "Sleeper AC Coach", price: 1900, duration: "16h 00m", tag: "Balanced" },
      { id: "g-t3", mode: "Flight", name: "Akasa Air Direct to GOX", price: 4800, duration: "2h 30m", tag: "Fastest" },
    ],
    activities: [
      { id: "ga1", day: 1, title: "Chapora Fort & Vagator Cliff", start: "10:00", end: "12:30", category: "Sightseeing", cost: 0, outdoor: true, indoorAlt: "Museum of Goa (MOG)", done: false },
      { id: "ga2", day: 1, title: "Anjuna Beach Shack Sunset", start: "16:30", end: "19:00", category: "Explore", cost: 700, outdoor: true, indoorAlt: "Artjuna Indoor Courtyard Cafe", done: false },
      { id: "ga3", day: 2, title: "Old Goa Churches & Fontainhas", start: "10:00", end: "13:30", category: "Sightseeing", cost: 200, outdoor: true, indoorAlt: "Basilica of Bom Jesus & Heritage Gallery", done: false },
      { id: "ga4", day: 2, title: "Water Sports at Baga Beach", start: "15:00", end: "17:30", category: "Adventure", cost: 1500, outdoor: true, indoorAlt: "Snow Park Indoor Arena", done: false },
    ],
    packing: ["Sunscreen SPF 50+", "Sunglasses & Flip Flops", "Driving License (Scooty)", "Beachwear", "Power Bank"],
  },
  Rishikesh: {
    tagline: "Ganga aarti, white-water rafting & cliff cafes",
    image: "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&w=1200&q=80",
    weather: "22°C • River Breeze",
    bestFor: "Rafting & Chill Vibes",
    stays: [
      { id: "r-s1", name: "Moustache Hostel Tapovan", type: "Hostel", pricePerNight: 700, rating: 4.6, perks: "Rooftop yoga, Cafe", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80" },
      { id: "r-s2", name: "Divine Resort & Spa", type: "Hotel", pricePerNight: 3400, rating: 4.5, perks: "Ganga view, Breakfast", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
      { id: "r-s3", name: "Aloha on the Ganges", type: "Luxury", pricePerNight: 8200, rating: 4.8, perks: "Infinity pool, Private ghat", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
    ],
    transports: [
      { id: "r-t1", mode: "Bus", name: "UPSRTC / Zingbus AC", price: 650, duration: "5h 30m", tag: "Cheapest" },
      { id: "r-t2", mode: "Train", name: "Nanda Devi AC Express", price: 950, duration: "4h 45m", tag: "Balanced" },
      { id: "r-t3", mode: "Flight", name: "Flight to Dehradun + Cab", price: 4200, duration: "2h 15m", tag: "Fastest" },
    ],
    activities: [
      { id: "ra1", day: 1, title: "16km Ganga River Rafting", start: "09:30", end: "12:30", category: "Adventure", cost: 1000, outdoor: true, indoorAlt: "Beatles Ashram Art Gallery & Cafe", done: false },
      { id: "ra2", day: 1, title: "Triveni Ghat Evening Ganga Aarti", start: "17:30", end: "19:00", category: "Sightseeing", cost: 0, outdoor: true, indoorAlt: "Parmarth Niketan Covered Hall", done: false },
      { id: "ra3", day: 2, title: "Neer Garh Waterfall Trek", start: "10:00", end: "13:00", category: "Adventure", cost: 100, outdoor: true, indoorAlt: "Little Buddha Cafe (Indoor Deck)", done: false },
    ],
    packing: ["Quick-Dry Clothes (Rafting)", "Waterproof Phone Pouch", "Light Hoodie", "Comfortable Sneakers", "ID Proof"],
  },
  Jaipur: {
    tagline: "Royal forts, pink bazaars & heritage Rajasthani food",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    weather: "24°C • Clear Skies",
    bestFor: "Heritage & Food",
    stays: [
      { id: "j-s1", name: "Zostel Jaipur", type: "Hostel", pricePerNight: 750, rating: 4.5, perks: "Central location, Rooftop", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80" },
      { id: "j-s2", name: "Pearl Palace Heritage", type: "Hotel", pricePerNight: 2600, rating: 4.7, perks: "Heritage rooms, Rooftop dining", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
      { id: "j-s3", name: "Rambagh Palace", type: "Luxury", pricePerNight: 14000, rating: 4.9, perks: "Royal suites, Heritage gardens", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
    ],
    transports: [
      { id: "j-t1", mode: "Bus", name: "NeuGo Electric AC Bus", price: 700, duration: "5h 30m", tag: "Cheapest" },
      { id: "j-t2", mode: "Train", name: "Vande Bharat Express (CC)", price: 1050, duration: "4h 15m", tag: "Balanced" },
      { id: "j-t3", mode: "Flight", name: "Direct Flight to JAI", price: 3800, duration: "1h 10m", tag: "Fastest" },
    ],
    activities: [
      { id: "ja1", day: 1, title: "Amer Fort & Sheesh Mahal", start: "09:30", end: "12:30", category: "Sightseeing", cost: 250, outdoor: true, indoorAlt: "Albert Hall Museum", done: false },
      { id: "ja2", day: 1, title: "Hawa Mahal & Johari Bazaar", start: "15:00", end: "18:00", category: "Explore", cost: 150, outdoor: true, indoorAlt: "City Palace Indoor Galleries", done: false },
      { id: "ja3", day: 2, title: "Nahargarh Fort Sunset View", start: "16:30", end: "19:00", category: "Sightseeing", cost: 200, outdoor: true, indoorAlt: "Chokhi Dhani Covered Dining", done: false },
    ],
    packing: ["Comfortable Walking Shoes", "Cotton Outfits", "Sunglasses & Cap", "Student ID (Fort Discounts)", "Power Bank"],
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
  tagline: `Custom smart itinerary, stays & live schedule for ${cityName}`,
  image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
  weather: "23°C • Pleasant",
  bestFor: "Custom Explorer",
  stays: [
    { id: `${cityName}-s1`, name: `${cityName} Backpacker Hostel`, type: "Hostel", pricePerNight: 800, rating: 4.4, perks: "Shared lounge, Free Wi-Fi", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80" },
    { id: `${cityName}-s2`, name: `${cityName} Central Boutique Hotel`, type: "Hotel", pricePerNight: 2700, rating: 4.5, perks: "Breakfast included, AC", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
    { id: `${cityName}-s3`, name: `Grand ${cityName} Resort & Spa`, type: "Luxury", pricePerNight: 7800, rating: 4.8, perks: "Pool, Fine dining, Spa", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
  ],
  transports: [
    { id: `${cityName}-t1`, mode: "Bus", name: `AC Volvo Sleeper to ${cityName}`, price: 950, duration: "10h 00m", tag: "Cheapest" },
    { id: `${cityName}-t2`, mode: "Train", name: `Express Train to ${cityName} (3A)`, price: 1100, duration: "9h 30m", tag: "Balanced" },
    { id: `${cityName}-t3`, mode: "Flight", name: `Direct Flight to ${cityName}`, price: 4900, duration: "2h 00m", tag: "Fastest" },
  ],
  activities: [
    { id: `${cityName}-a1`, day: 1, title: `${cityName} City Landmark & Heritage Walk`, start: "10:00", end: "12:30", category: "Sightseeing", cost: 200, outdoor: true, indoorAlt: `${cityName} Local History Museum`, done: false },
    { id: `${cityName}-a2`, day: 1, title: `Local Cuisine Lunch at ${cityName} Market`, start: "13:00", end: "14:30", category: "Food", cost: 400, outdoor: false, indoorAlt: `${cityName} Artisan Indoor Cafe`, done: false },
    { id: `${cityName}-a3`, day: 1, title: `Sunset Viewpoint & Evening Bazaar`, start: "16:30", end: "19:00", category: "Explore", cost: 250, outdoor: true, indoorAlt: `${cityName} Cultural Emporium`, done: false },
    { id: `${cityName}-a4`, day: 2, title: `${cityName} Scenic Nature & Adventure Spot`, start: "09:30", end: "13:00", category: "Adventure", cost: 600, outdoor: true, indoorAlt: `${cityName} Indoor Activity Lounge`, done: false },
  ],
  packing: ["ID Proof (Aadhaar)", "Power Bank & Charger", "Comfortable Shoes", "Water Bottle", "First Aid Basics"],
});

const createTripObject = (destination = "Manali", fromCity = "Delhi", days = 3, budget = 18000, travelers = ["Ujjwal", "Ishika", "Aarav", "Rohan"]) => {
  const cityData = PRESET_DESTINATIONS[destination] || buildCustomCityData(destination);
  return {
    id: `trip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    bookingCode: `TD-${Math.floor(100000 + Math.random() * 900000)}`,
    title: `${destination} Group Getaway`,
    tagline: cityData.tagline,
    image: cityData.image,
    weather: cityData.weather,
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
    packing: cityData.packing.map((item, idx) => ({ id: `pk-${idx}`, text: item, checked: false })),
    expenses: [
      { id: "e1", title: "Snacks & Local Transit", category: "Cab", amount: 1200, paidBy: travelers[0] || "Ujjwal" },
      { id: "e2", title: "Welcome Cafe Lunch", category: "Food", amount: 1600, paidBy: travelers[1] || travelers[0] || "Ishika" },
    ],
    settledKeys: [],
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
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState(false);

  // Modals
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [actForm, setActForm] = useState({ title: "", start: "10:00", end: "11:30", category: "Sightseeing", cost: 200, outdoor: true, indoorAlt: "" });

  const [showCustomStayModal, setShowCustomStayModal] = useState(false);
  const [stayForm, setStayForm] = useState({ name: "", type: "Hostel", pricePerNight: 1200, perks: "Wi-Fi, Great Location" });

  const [showCustomTransportModal, setShowCustomTransportModal] = useState(false);
  const [transForm, setTransForm] = useState({ mode: "Train", name: "", price: 1500, duration: "8h 00m" });

  const [newTraveler, setNewTraveler] = useState("");
  const [newPackItem, setNewPackItem] = useState("");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "", category: "Food", paidBy: "" });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    } catch (e) {}
  }, [trips]);

  const showToast = (msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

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
  const activitiesTotal = activeTrip.activities.reduce((sum, a) => sum + Number(a.cost || 0) * travelerCount, 0);
  const extraExpensesTotal = activeTrip.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const grandTotal = stayTotal + transportTotal + activitiesTotal + extraExpensesTotal;
  const perPerson = Math.round(grandTotal / travelerCount);
  const isOverBudget = grandTotal > activeTrip.budget;
  const budgetPct = Math.min(100, Math.round((grandTotal / Math.max(1, activeTrip.budget)) * 100));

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
    showToast(`Smart trip plan generated for ${formatted}!`, "success");
  };

  const applyPackageTier = (tierIndex) => {
    const sortedStays = [...activeTrip.stays].sort((a, b) => a.pricePerNight - b.pricePerNight);
    const sortedTrans = [...activeTrip.transports].sort((a, b) => a.price - b.price);
    const stayPick = sortedStays[Math.min(tierIndex, sortedStays.length - 1)];
    const transPick = sortedTrans[Math.min(tierIndex, sortedTrans.length - 1)];
    updateActiveTrip({
      selectedStayId: stayPick?.id || activeTrip.selectedStayId,
      selectedTransportId: transPick?.id || activeTrip.selectedTransportId,
    });
    showToast("Package updated! Budget recalculated.", "success");
  };

  // 1-Click Auto Budget Optimizer
  const autoOptimizeBudget = () => {
    const cheapestStay = [...activeTrip.stays].sort((a, b) => a.pricePerNight - b.pricePerNight)[0];
    const cheapestTrans = [...activeTrip.transports].sort((a, b) => a.price - b.price)[0];
    updateActiveTrip({
      selectedStayId: cheapestStay?.id || activeTrip.selectedStayId,
      selectedTransportId: cheapestTrans?.id || activeTrip.selectedTransportId,
    });
    showToast("Auto-optimized Stay & Transport to save maximum ₹!", "success");
  };

  // Domino Auto-Shift Engine
  const triggerDominoShift = (activityId, delayMinutes, label = "Domino Auto-Shift") => {
    setHistoryStack((prev) => [...prev, activeTrip.activities]);
    const dayActs = activeTrip.activities
      .filter((a) => a.day === selectedDay)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

    const idx = activityId ? dayActs.findIndex((a) => a.id === activityId) : 0;
    if (idx === -1 || dayActs.length === 0) return;

    const shiftedIds = new Set(dayActs.slice(idx).map((a) => a.id));
    const updated = activeTrip.activities.map((act) => {
      if (!shiftedIds.has(act.id)) return act;
      return {
        ...act,
        prevStart: act.prevStart || act.start,
        start: fromMinutes(toMinutes(act.start) + delayMinutes),
        end: fromMinutes(toMinutes(act.end) + delayMinutes),
        shifted: true,
      };
    });
    updateActiveTrip({ activities: updated });
    showToast(`${label}: ${shiftedIds.size} slots shifted by +${delayMinutes} mins!`, "warning");
  };

  const toggleRainAlert = () => {
    const nextRain = !activeTrip.rainAlert;
    let updatedPacking = activeTrip.packing || [];
    if (nextRain && !updatedPacking.some((p) => p.text.toLowerCase().includes("umbrella"))) {
      updatedPacking = [{ id: `pk-rain-${Date.now()}`, text: "Compact Umbrella / Raincoat (Rain Alert)", checked: false }, ...updatedPacking];
    }
    updateActiveTrip({ rainAlert: nextRain, packing: updatedPacking });
    showToast(nextRain ? "Rain Alert Active! Outdoor slots flagged & Umbrella added to Packing." : "Rain Alert cleared.", nextRain ? "warning" : "info");
  };

  const autoFixAllRainConflicts = () => {
    setHistoryStack((prev) => [...prev, activeTrip.activities]);
    let count = 0;
    const updated = activeTrip.activities.map((a) => {
      if (a.day === selectedDay && a.outdoor) {
        count++;
        return { ...a, title: a.indoorAlt || `Indoor Backup (${a.title})`, outdoor: false, swapped: true };
      }
      return a;
    });
    updateActiveTrip({ activities: updated });
    showToast(`Smart-swapped ${count} outdoor activities to indoor backups!`, "success");
  };

  const smartSwapIndoor = (activityId) => {
    setHistoryStack((prev) => [...prev, activeTrip.activities]);
    updateActiveTrip({
      activities: activeTrip.activities.map((a) =>
        a.id === activityId ? { ...a, title: a.indoorAlt || `Indoor Backup (${a.title})`, outdoor: false, swapped: true } : a
      ),
    });
    showToast("Swapped to indoor alternative!", "success");
  };

  const undoLastShift = () => {
    if (historyStack.length === 0) return;
    const previous = historyStack[historyStack.length - 1];
    setHistoryStack((prev) => prev.slice(0, -1));
    updateActiveTrip({ activities: previous });
    showToast("Schedule restored to previous state.", "info");
  };

  const saveActivity = (e) => {
    e.preventDefault();
    if (!actForm.title.trim()) return;
    if (toMinutes(actForm.end) <= toMinutes(actForm.start)) {
      showToast("End time must be after Start time.", "warning");
      return;
    }
    if (editingActivity) {
      updateActiveTrip({
        activities: activeTrip.activities.map((a) => (a.id === editingActivity.id ? { ...a, ...actForm, cost: Number(actForm.cost) || 0 } : a)),
      });
    } else {
      updateActiveTrip({
        activities: [
          ...activeTrip.activities,
          {
            id: `act-${Date.now()}`,
            day: selectedDay,
            ...actForm,
            cost: Number(actForm.cost) || 0,
            indoorAlt: actForm.indoorAlt || "Nearby Indoor Cafe & Lounge",
            done: false,
          },
        ],
      });
    }
    setShowActivityModal(false);
    setEditingActivity(null);
    showToast("Activity saved to timeline!", "success");
  };

  const addCustomStay = (e) => {
    e.preventDefault();
    if (!stayForm.name.trim()) return;
    const newStay = {
      id: `custom-stay-${Date.now()}`,
      name: stayForm.name.trim(),
      type: stayForm.type,
      pricePerNight: Number(stayForm.pricePerNight) || 1000,
      rating: 4.6,
      perks: stayForm.perks || "Custom Stay",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
    };
    updateActiveTrip({ stays: [newStay, ...activeTrip.stays], selectedStayId: newStay.id });
    setStayForm({ name: "", type: "Hostel", pricePerNight: 1200, perks: "Wi-Fi, Great Location" });
    setShowCustomStayModal(false);
    showToast(`Added & selected "${newStay.name}"`, "success");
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
      tag: "Custom",
    };
    updateActiveTrip({ transports: [newTrans, ...activeTrip.transports], selectedTransportId: newTrans.id });
    setTransForm({ mode: "Train", name: "", price: 1500, duration: "8h 00m" });
    setShowCustomTransportModal(false);
    showToast(`Added & selected "${newTrans.name}"`, "success");
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!expenseForm.title.trim() || !expenseForm.amount) return;
    const paidBy = expenseForm.paidBy || activeTrip.travelers[0] || "Ujjwal";
    updateActiveTrip({
      expenses: [
        ...activeTrip.expenses,
        { id: `exp-${Date.now()}`, title: expenseForm.title.trim(), category: expenseForm.category, amount: Number(expenseForm.amount), paidBy },
      ],
    });
    setExpenseForm({ title: "", amount: "", category: "Food", paidBy });
    showToast("Expense logged & group balances updated!", "success");
  };

  // Balances & Settlements
  const { personBalances, settlements } = useMemo(() => {
    const paidMap = {};
    activeTrip.travelers.forEach((t) => (paidMap[t] = 0));
    const total = activeTrip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const share = total / travelerCount;

    activeTrip.expenses.forEach((e) => {
      if (paidMap[e.paidBy] !== undefined) paidMap[e.paidBy] += Number(e.amount || 0);
    });

    const pBalances = Object.entries(paidMap).map(([person, paid]) => ({
      person,
      paid,
      net: Math.round(paid - share),
    }));

    const debtors = pBalances.filter((b) => b.net < -1).map((b) => ({ person: b.person, amount: -b.net }));
    const creditors = pBalances.filter((b) => b.net > 1).map((b) => ({ person: b.person, amount: b.net }));

    const result = [];
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(debtors[i].amount, creditors[j].amount);
      result.push({ key: `${debtors[i].person}->${creditors[j].person}`, from: debtors[i].person, to: creditors[j].person, amount: pay });
      debtors[i].amount -= pay;
      creditors[j].amount -= pay;
      if (debtors[i].amount === 0) i++;
      if (creditors[j].amount === 0) j++;
    }
    return { personBalances: pBalances, settlements: result };
  }, [activeTrip.expenses, activeTrip.travelers, travelerCount]);

  const copySummary = () => {
    const text = `🎫 Trip Domino Pass (${activeTrip.bookingCode})\n📍 ${activeTrip.fromCity} → ${activeTrip.destination} (${activeTrip.days} Days)\n🏨 Stay: ${selectedStay?.name} (₹${selectedStay?.pricePerNight}/night)\n🚆 Transport: ${selectedTransport?.name} (₹${selectedTransport?.price})\n💰 Est. Total: ₹${grandTotal.toLocaleString("en-IN")} (₹${perPerson.toLocaleString("en-IN")}/person)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast("Trip summary copied for WhatsApp!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const dayActivities = activeTrip.activities
    .filter((a) => a.day === selectedDay)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

  const dayCompletedCount = dayActivities.filter((a) => a.done).length;
  const outdoorCountToday = dayActivities.filter((a) => a.outdoor).length;

  const sortedStays = [...activeTrip.stays].sort((a, b) =>
    staySort === "price-asc" ? a.pricePerNight - b.pricePerNight : b.pricePerNight - a.pricePerNight
  );

  const filteredTransports = activeTrip.transports.filter((t) => transportFilter === "All" || t.mode === transportFilter);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-28 font-sans">
      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-2xl text-white text-xs font-bold flex items-center gap-2 transition-all ${
            toast.type === "success" ? "bg-emerald-600" : toast.type === "warning" ? "bg-amber-600" : "bg-slate-900"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          {toast.msg}
        </div>
      )}

      {/* Rich Hero Banner Header */}
      <header className="relative bg-[#071526] text-white pt-4 pb-24 px-4 overflow-hidden">
        <img
          src={activeTrip.image || PRESET_DESTINATIONS.Manali.image}
          alt={activeTrip.destination}
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071526]/90 via-[#0c2749]/85 to-[#071526]" />

        <div className="relative max-w-6xl mx-auto">
          {/* Top Navbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black tracking-tight leading-none">
                    Trip<span className="text-sky-400">Domino</span>
                  </h1>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-400/30 px-2 py-0.5 rounded-full">
                    LIVE ENGINE
                  </span>
                </div>
                <p className="text-xs text-sky-200/80 mt-0.5">Auto-Shifting Group Itinerary & Disruption Recovery</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl text-xs font-semibold text-sky-100">
                {activeTrip.rainAlert ? <CloudRain className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-300" />}
                {activeTrip.rainAlert ? "Heavy Rain Alert" : activeTrip.weather || "22°C Pleasant"}
              </div>
              <select
                value={activeTrip.id}
                onChange={(e) => {
                  setActiveTripId(e.target.value);
                  setSelectedDay(1);
                }}
                className="bg-white/10 border border-white/20 text-white text-xs font-bold rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              >
                {trips.map((t) => (
                  <option key={t.id} value={t.id} className="text-slate-900">
                    Saved: {t.destination} ({t.days}D)
                  </option>
                ))}
              </select>
              <button
                onClick={() => handleSearchDestination("Udaipur")}
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1 shadow-md transition"
              >
                <Plus className="w-3.5 h-3.5" /> New Trip
              </button>
            </div>
          </div>

          {/* Glassmorphic Search Bar */}
          <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-4 md:p-5 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-3">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">From City</label>
                <input
                  value={searchFrom}
                  onChange={(e) => {
                    setSearchFrom(e.target.value);
                    updateActiveTrip({ fromCity: e.target.value });
                  }}
                  className="w-full mt-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-4">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">
                  Destination (Any Indian City)
                </label>
                <div className="relative mt-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchDestination(searchTo)}
                    placeholder={`Active: ${activeTrip.destination} (Type Kasol, Shimla...)`}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">Days</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={activeTrip.days}
                  onChange={(e) => updateActiveTrip({ days: Math.max(1, Math.min(10, Number(e.target.value) || 1)) })}
                  className="w-full mt-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">Max Budget (₹)</label>
                <input
                  type="number"
                  step={1000}
                  value={activeTrip.budget}
                  onChange={(e) => updateActiveTrip({ budget: Number(e.target.value) || 0 })}
                  className="w-full mt-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>

              <div className="md:col-span-1">
                <button
                  onClick={() => handleSearchDestination(searchTo || activeTrip.destination)}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black rounded-xl shadow-lg shadow-blue-500/30 transition"
                >
                  GO
                </button>
              </div>
            </div>

            {/* BookMyShow-style Trending Destination Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-rose-500" /> Trending:
              </span>
              {Object.keys(PRESET_DESTINATIONS).map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearchDestination(city)}
                  className={`text-xs px-3.5 py-1 rounded-full font-bold transition ${
                    activeTrip.destination === city
                      ? "bg-slate-900 text-white shadow"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {city}
                </button>
              ))}
              {searchTo.trim() && (
                <button
                  onClick={() => handleSearchDestination(searchTo)}
                  className="text-xs px-3.5 py-1 rounded-full font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  + Generate Custom Trip to "{searchTo.trim()}"
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Floating Navigation Bar */}
      <div className="max-w-6xl mx-auto px-4 -mt-12 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-wrap justify-between gap-2 border border-slate-200/80">
          {[
            { id: "packages", label: "Explore & Packages", icon: Sparkles },
            { id: "stays", label: "Stays & Hostels", icon: Hotel },
            { id: "transport", label: "Transport", icon: Train },
            { id: "planner", label: "Domino Engine", icon: Zap, badge: "CORE" },
            { id: "packing", label: "Smart Packing", icon: Briefcase },
            { id: "pass", label: "Trip Pass & Split", icon: Ticket },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[125px] flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-bold text-xs sm:text-sm transition ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.badge && !active && (
                  <span className="text-[9px] font-black bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 mt-6 space-y-6">
        {/* Live Budget Health Strip */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[240px]">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-slate-600">
                Budget Utilization: <strong className="text-slate-900">₹{grandTotal.toLocaleString("en-IN")}</strong> / ₹{activeTrip.budget.toLocaleString("en-IN")}
              </span>
              <span className={isOverBudget ? "text-rose-600" : "text-emerald-600"}>{budgetPct}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
              <div
                style={{ width: `${Math.min(100, (stayTotal / Math.max(1, grandTotal)) * budgetPct)}%` }}
                className="bg-blue-500 h-full"
                title={`Stay: ₹${stayTotal}`}
              />
              <div
                style={{ width: `${Math.min(100, (transportTotal / Math.max(1, grandTotal)) * budgetPct)}%` }}
                className="bg-indigo-500 h-full"
                title={`Transport: ₹${transportTotal}`}
              />
              <div
                style={{ width: `${Math.min(100, ((activitiesTotal + extraExpensesTotal) / Math.max(1, grandTotal)) * budgetPct)}%` }}
                className={isOverBudget ? "bg-rose-500 h-full" : "bg-emerald-500 h-full"}
                title={`Activities & Expenses: ₹${activitiesTotal + extraExpensesTotal}`}
              />
            </div>
            <div className="flex flex-wrap gap-3 mt-2 text-[11px] font-semibold text-slate-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" /> Stay ₹{stayTotal.toLocaleString("en-IN")}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500" /> Transit ₹{transportTotal.toLocaleString("en-IN")}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Activities + Split ₹{(activitiesTotal + extraExpensesTotal).toLocaleString("en-IN")}</span>
            </div>
          </div>

          {isOverBudget ? (
            <button
              onClick={autoOptimizeBudget}
              className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md animate-pulse"
            >
              <TrendingDown className="w-4 h-4" /> Auto-Optimize to Fit Budget
            </button>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3.5 py-2 rounded-xl text-xs font-bold">
              Saving ₹{(activeTrip.budget - grandTotal).toLocaleString("en-IN")} under budget
            </div>
          )}
        </div>

        {/* TAB 1: EXPLORE & PACKAGES */}
        {activeTab === "packages" && (
          <div className="space-y-6">
            {/* BookMyShow Style Destination Visual Cards */}
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 mb-3">Popular Weekend Escapes</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(PRESET_DESTINATIONS).map(([city, info]) => {
                  const isCurrent = activeTrip.destination === city;
                  return (
                    <button
                      key={city}
                      onClick={() => handleSearchDestination(city)}
                      className={`group relative h-36 rounded-2xl overflow-hidden text-left shadow-sm border-2 transition ${
                        isCurrent ? "border-blue-600 ring-2 ring-blue-500/30" : "border-transparent hover:scale-[1.02]"
                      }`}
                    >
                      <img src={info.image} alt={city} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 flex flex-col justify-between">
                        <span className="self-start text-[10px] font-bold bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full">
                          {info.weather}
                        </span>
                        <div>
                          <p className="text-white font-black text-base leading-tight">{city}</p>
                          <p className="text-[11px] text-slate-200 line-clamp-1">{info.bestFor}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Package Tiers */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-xl font-black text-slate-900">{activeTrip.destination} Curated Packages</h2>
                  <p className="text-xs text-slate-500">{activeTrip.tagline}</p>
                </div>
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                  {activeTrip.fromCity} → {activeTrip.destination} • {activeTrip.days}D • {travelerCount} Friends
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { name: "Budget Saver", badge: "Student Favorite", desc: "Top-rated hostel + economical transit", idx: 0, ring: "border-emerald-500" },
                  { name: "Best Value", badge: "Most Popular", desc: "3-Star comfort hotel + smooth express", idx: 1, ring: "border-blue-600" },
                  { name: "Luxury Escape", badge: "Premium", desc: "5-Star resort + fastest flight/cab", idx: 2, ring: "border-amber-500" },
                ].map((tier) => {
                  const sList = [...activeTrip.stays].sort((a, b) => a.pricePerNight - b.pricePerNight);
                  const tList = [...activeTrip.transports].sort((a, b) => a.price - b.price);
                  const st = sList[Math.min(tier.idx, sList.length - 1)];
                  const tr = tList[Math.min(tier.idx, tList.length - 1)];
                  const estTotal = (st?.pricePerNight || 0) * nights * Math.ceil(travelerCount / 2) + (tr?.price || 0) * travelerCount;
                  const isSelected = activeTrip.selectedStayId === st?.id && activeTrip.selectedTransportId === tr?.id;

                  return (
                    <div
                      key={tier.name}
                      className={`bg-white rounded-3xl p-5 shadow-sm border-2 transition flex flex-col justify-between ${
                        isSelected ? `${tier.ring} shadow-lg` : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                            {tier.badge}
                          </span>
                          {isSelected && (
                            <span className="text-xs font-extrabold text-emerald-600 flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Active
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-black text-slate-900">{tier.name}</h3>
                        <p className="text-xs text-slate-500 mb-4">{tier.desc}</p>

                        <div className="space-y-2.5 text-xs bg-slate-50 p-3.5 rounded-2xl mb-4 border border-slate-100">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500 flex items-center gap-1.5"><Hotel className="w-4 h-4 text-blue-600" /> Stay</span>
                            <span className="font-bold text-slate-800 text-right">{st?.name}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500 flex items-center gap-1.5"><Train className="w-4 h-4 text-indigo-600" /> Transit</span>
                            <span className="font-bold text-slate-800 text-right">{tr?.name}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-end justify-between mb-4">
                          <div>
                            <p className="text-[11px] text-slate-500 font-semibold">Stay + Transit ({travelerCount} pax)</p>
                            <p className="text-2xl font-black text-slate-900">₹{estTotal.toLocaleString("en-IN")}</p>
                          </div>
                          <p className="text-xs font-bold text-blue-600">
                            ₹{Math.round(estTotal / travelerCount).toLocaleString("en-IN")}/person
                          </p>
                        </div>

                        <button
                          onClick={() => applyPackageTier(tier.idx)}
                          className={`w-full py-2.5 rounded-xl font-extrabold text-sm transition ${
                            isSelected ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-blue-600 text-white"
                          }`}
                        >
                          {isSelected ? "Selected Package" : `Select ${tier.name}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STAYS & HOSTELS */}
        {activeTab === "stays" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">Stays & Hostels in {activeTrip.destination}</h2>
                <p className="text-xs text-slate-500">Pick from verified stays or add your own custom hotel/hostel price.</p>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sortedStays.map((stay) => {
                const selected = activeTrip.selectedStayId === stay.id;
                return (
                  <div
                    key={stay.id}
                    className={`bg-white rounded-3xl overflow-hidden border-2 transition shadow-sm ${
                      selected ? "border-blue-600 shadow-lg" : "border-slate-200"
                    }`}
                  >
                    <div className="relative h-36 bg-slate-200">
                      <img src={stay.img} alt={stay.name} className="w-full h-full object-cover" />
                      <span className="absolute top-3 left-3 text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-white/90 text-slate-900">
                        {stay.type}
                      </span>
                      <span className="absolute top-3 right-3 text-xs font-black bg-slate-900/80 text-amber-400 px-2 py-0.5 rounded-lg flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400" /> {stay.rating}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-black text-slate-900">{stay.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 mb-4">{stay.perks}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div>
                          <span className="text-xl font-black text-slate-900">₹{stay.pricePerNight}</span>
                          <span className="text-xs text-slate-500"> / night</span>
                        </div>
                        <button
                          onClick={() => {
                            updateActiveTrip({ selectedStayId: stay.id });
                            showToast(`Stay updated to ${stay.name}`, "success");
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                            selected ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-blue-600 text-white"
                          }`}
                        >
                          {selected ? "Selected ✓" : "Select"}
                        </button>
                      </div>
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
                <h2 className="text-xl font-black">Transport: {activeTrip.fromCity} → {activeTrip.destination}</h2>
                <p className="text-xs text-slate-500">Compare Bus, Train & Flight tickets or log your own booking.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {["All", "Bus", "Train", "Flight"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTransportFilter(m)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      transportFilter === m ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {m}
                  </button>
                ))}
                <button
                  onClick={() => setShowCustomTransportModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Custom Ticket
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTransports.map((tr) => {
                const selected = activeTrip.selectedTransportId === tr.id;
                return (
                  <div
                    key={tr.id}
                    className={`bg-white rounded-2xl p-4 border-2 flex flex-wrap items-center justify-between gap-4 transition ${
                      selected ? "border-blue-600 shadow-md" : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        {tr.mode === "Flight" ? <Plane className="w-6 h-6" /> : tr.mode === "Bus" ? <Bus className="w-6 h-6" /> : <Train className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded">{tr.mode}</span>
                          {tr.tag && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{tr.tag}</span>}
                        </div>
                        <h3 className="font-black text-slate-900 mt-1">{tr.name}</h3>
                        <p className="text-xs text-slate-500">Est. Duration: {tr.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-black text-slate-900">₹{tr.price}</p>
                        <p className="text-[11px] text-slate-500">per traveler</p>
                      </div>
                      <button
                        onClick={() => {
                          updateActiveTrip({ selectedTransportId: tr.id });
                          showToast(`Transport updated to ${tr.name}`, "success");
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-extrabold ${
                          selected ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-blue-600 text-white"
                        }`}
                      >
                        {selected ? "Selected ✓" : "Select Ticket"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: DOMINO DISRUPTION ENGINE */}
        {activeTab === "planner" && (
          <div className="space-y-5">
            {/* Live Disruption Command Center */}
            <div className="bg-gradient-to-r from-slate-900 via-[#0f2544] to-indigo-950 text-white rounded-3xl p-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Live Disruption Command Center
                  </span>
                  <h2 className="text-lg font-black mt-0.5">Test Real-World Travel Chaos in 1 Click</h2>
                </div>
                {historyStack.length > 0 && (
                  <button
                    onClick={undoLastShift}
                    className="bg-white/15 hover:bg-white/25 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Undo Last Action ({historyStack.length})
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => triggerDominoShift(null, 120, "Train/Flight Delayed")}
                  className="bg-white/10 hover:bg-rose-500/30 border border-white/15 rounded-2xl p-3.5 text-left transition"
                >
                  <div className="flex items-center justify-between">
                    <Train className="w-5 h-5 text-rose-400" />
                    <span className="text-[10px] font-bold bg-rose-500/30 text-rose-200 px-2 py-0.5 rounded-full">+2 Hours</span>
                  </div>
                  <p className="font-extrabold text-sm mt-2">Simulate Transit Delay</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Auto-shifts entire Day {selectedDay} schedule</p>
                </button>

                <button
                  onClick={toggleRainAlert}
                  className={`border rounded-2xl p-3.5 text-left transition ${
                    activeTrip.rainAlert
                      ? "bg-amber-500/30 border-amber-400"
                      : "bg-white/10 hover:bg-amber-500/20 border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <CloudRain className="w-5 h-5 text-amber-300" />
                    <span className="text-[10px] font-bold bg-amber-500/30 text-amber-200 px-2 py-0.5 rounded-full">
                      {activeTrip.rainAlert ? "ACTIVE" : "OFF"}
                    </span>
                  </div>
                  <p className="font-extrabold text-sm mt-2">Simulate Sudden Rainstorm</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Flags {outdoorCountToday} outdoor plans & updates packing</p>
                </button>

                <button
                  onClick={autoFixAllRainConflicts}
                  disabled={!activeTrip.rainAlert || outdoorCountToday === 0}
                  className={`border rounded-2xl p-3.5 text-left transition ${
                    activeTrip.rainAlert && outdoorCountToday > 0
                      ? "bg-emerald-500/30 hover:bg-emerald-500/40 border-emerald-400 cursor-pointer"
                      : "bg-white/5 border-white/10 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <RefreshCw className="w-5 h-5 text-emerald-300" />
                    <span className="text-[10px] font-bold bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full">1-Click AI Fix</span>
                  </div>
                  <p className="font-extrabold text-sm mt-2">Auto-Fix All Rain Conflicts</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Swaps all outdoor spots to covered backups</p>
                </button>
              </div>
            </div>

            {/* Day Tabs & Progress */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto">
                {Array.from({ length: activeTrip.days }, (_, i) => i + 1).map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                      selectedDay === d ? "bg-slate-900 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Day {d}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500">
                  Progress: <strong className="text-emerald-600">{dayCompletedCount}/{dayActivities.length}</strong> done
                </span>
                <button
                  onClick={() => {
                    setEditingActivity(null);
                    setActForm({ title: "", start: "10:00", end: "11:30", category: "Sightseeing", cost: 200, outdoor: true, indoorAlt: "" });
                    setShowActivityModal(true);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Slot
                </button>
              </div>
            </div>

            {/* Timeline View */}
            {dayActivities.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
                <p className="text-slate-500 font-bold mb-3">No activities scheduled for Day {selectedDay} yet.</p>
                <button onClick={() => setShowActivityModal(true)} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold">
                  + Add First Activity
                </button>
              </div>
            ) : (
              <div className="space-y-3 relative">
                {dayActivities.map((act, index) => {
                  const hasRainConflict = activeTrip.rainAlert && act.outdoor;
                  const isLateNight = toMinutes(act.end) >= 21 * 60;
                  const nextAct = dayActivities[index + 1];
                  const gapMins = nextAct ? toMinutes(nextAct.start) - toMinutes(act.end) : null;

                  return (
                    <div key={act.id}>
                      <div
                        className={`bg-white rounded-2xl p-4 border-2 transition ${
                          hasRainConflict
                            ? "border-amber-400 bg-amber-50/40"
                            : isLateNight
                            ? "border-rose-400 bg-rose-50/30"
                            : act.done
                            ? "border-emerald-200 opacity-70"
                            : "border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={act.done}
                              onChange={() =>
                                updateActiveTrip({
                                  activities: activeTrip.activities.map((a) => (a.id === act.id ? { ...a, done: !a.done } : a)),
                                })
                              }
                              className="mt-1.5 w-4 h-4 accent-blue-600 cursor-pointer"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                                  <Clock className="w-3.5 h-3.5" />
                                  {act.shifted && act.prevStart && (
                                    <span className="line-through text-slate-400 mr-1">{act.prevStart}</span>
                                  )}
                                  {act.start} – {act.end}
                                </span>
                                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                                  {act.category}
                                </span>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                                  {act.cost > 0 ? `₹${act.cost}/pax` : "Free"}
                                </span>
                                <span className="text-[10px] font-bold text-slate-500">
                                  {act.outdoor ? "☀️ Outdoor" : "🏠 Indoor"}
                                </span>
                                {act.shifted && (
                                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">
                                    Domino Shifted
                                  </span>
                                )}
                                {act.swapped && (
                                  <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                                    Smart Swapped
                                  </span>
                                )}
                              </div>

                              <h3 className={`text-base font-black mt-1.5 ${act.done ? "line-through text-slate-400" : "text-slate-900"}`}>
                                {act.title}
                              </h3>

                              {hasRainConflict && (
                                <div className="mt-2.5 flex flex-wrap items-center gap-2 bg-amber-100 text-amber-950 px-3 py-2 rounded-xl text-xs font-bold">
                                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                                  Rain Conflict! Backup: {act.indoorAlt}
                                  <button
                                    onClick={() => smartSwapIndoor(act.id)}
                                    className="ml-auto bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded-lg font-extrabold"
                                  >
                                    1-Click Swap
                                  </button>
                                </div>
                              )}

                              {isLateNight && (
                                <p className="mt-1.5 text-xs font-extrabold text-rose-600 flex items-center gap-1">
                                  <AlertTriangle className="w-3.5 h-3.5" /> Late Night Alert: Ends after 9:00 PM
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              onClick={() => triggerDominoShift(act.id, 30, "Running Late")}
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100"
                            >
                              +30m Late
                            </button>
                            <button
                              onClick={() => triggerDominoShift(act.id, 60, "Major Delay")}
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                            >
                              +1 Hr Delay
                            </button>
                            <button
                              onClick={() => {
                                setEditingActivity(act);
                                setActForm({ title: act.title, start: act.start, end: act.end, category: act.category, cost: act.cost || 0, outdoor: act.outdoor, indoorAlt: act.indoorAlt || "" });
                                setShowActivityModal(true);
                              }}
                              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => updateActiveTrip({ activities: activeTrip.activities.filter((a) => a.id !== act.id) })}
                              className="p-2 rounded-xl text-rose-500 hover:bg-rose-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Transit Buffer Indicator between Slots */}
                      {gapMins !== null && (
                        <div className="flex items-center gap-2 pl-8 py-1.5 text-[11px] font-bold text-slate-400">
                          <div className="w-0.5 h-4 bg-slate-300" />
                          {gapMins < 0 ? (
                            <span className="text-rose-600">⚠️ Overlap Conflict ({Math.abs(gapMins)} mins overlap)</span>
                          ) : (
                            <span>🚗 {gapMins} min travel / buffer gap</span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SMART PACKING & SAFETY */}
        {activeTab === "packing" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-black flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-600" /> Smart Packing List ({activeTrip.destination})
                  </h2>
                  <p className="text-xs text-slate-500">Auto-adapts to destination weather & Rain Alerts.</p>
                </div>
                <span className="text-xs font-extrabold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {(activeTrip.packing || []).filter((p) => p.checked).length} / {(activeTrip.packing || []).length} Packed
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  value={newPackItem}
                  onChange={(e) => setNewPackItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newPackItem.trim()) {
                      updateActiveTrip({ packing: [...(activeTrip.packing || []), { id: `pk-${Date.now()}`, text: newPackItem.trim(), checked: false }] });
                      setNewPackItem("");
                    }
                  }}
                  placeholder="Add custom item (e.g. Bluetooth Speaker)..."
                  className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
                <button
                  onClick={() => {
                    if (!newPackItem.trim()) return;
                    updateActiveTrip({ packing: [...(activeTrip.packing || []), { id: `pk-${Date.now()}`, text: newPackItem.trim(), checked: false }] });
                    setNewPackItem("");
                  }}
                  className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
                >
                  + Add
                </button>
              </div>

              <div className="space-y-2">
                {(activeTrip.packing || []).map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-slate-50 px-3.5 py-2.5 rounded-xl">
                    <label className="flex items-center gap-3 text-sm font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() =>
                          updateActiveTrip({
                            packing: activeTrip.packing.map((p) => (p.id === item.id ? { ...p, checked: !p.checked } : p)),
                          })
                        }
                        className="w-4 h-4 accent-emerald-600"
                      />
                      <span className={item.checked ? "line-through text-slate-400" : "text-slate-800"}>{item.text}</span>
                    </label>
                    <button
                      onClick={() => updateActiveTrip({ packing: activeTrip.packing.filter((p) => p.id !== item.id) })}
                      className="text-rose-400 hover:text-rose-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 space-y-4">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-5 shadow-md">
                <h3 className="font-black text-base flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" /> Quick Travel Readiness
                </h3>
                <div className="space-y-2.5 text-xs text-slate-200">
                  <div className="bg-white/10 p-3 rounded-xl flex justify-between">
                    <span>National Emergency Helpline</span>
                    <strong className="text-emerald-400">112</strong>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl flex justify-between">
                    <span>Ambulance / Medical</span>
                    <strong className="text-emerald-400">108</strong>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl flex justify-between">
                    <span>Tourist Helpline (India)</span>
                    <strong className="text-emerald-400">1363</strong>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5">
                <h4 className="font-black text-sm text-amber-900 flex items-center gap-1.5">
                  <Umbrella className="w-4 h-4 text-amber-600" /> Weather Tip for {activeTrip.destination}
                </h4>
                <p className="text-xs text-amber-800 mt-1.5 leading-relaxed">
                  Keep digital copies of Aadhaar and train/bus tickets saved offline. If rain hits, head to the <strong>Domino Engine</strong> tab to swap outdoor stops in 1 click.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: DIGITAL TRIP PASS & SPLITWISE */}
        {activeTab === "pass" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* BookMyShow Style Boarding / Trip Pass */}
            <div className="lg:col-span-6 bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-[#071526] via-[#0e2d56] to-blue-700 text-white p-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-sky-300 font-black">
                    Official Trip Domino Pass • {activeTrip.bookingCode || "TD-2026"}
                  </span>
                  <h2 className="text-2xl font-black mt-0.5">{activeTrip.title}</h2>
                  <p className="text-xs text-sky-100 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {activeTrip.fromCity} → {activeTrip.destination} • {activeTrip.days} Days
                  </p>
                </div>
                {/* Crisp Visual QR Code SVG */}
                <div className="bg-white p-2 rounded-xl shadow">
                  <svg className="w-14 h-14 text-slate-900" viewBox="0 0 36 36" fill="currentColor">
                    <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zm18-4h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2zm10-20h4v4h-4V8zm0 8h4v4h-4v-4zm6-4h4v4h-4v-4zm-6 12h4v4h-4v-4zm6 0h4v4h-4v-4zm6 0h6v4h-6v-4zm-12 6h4v4h-4v-4zm6 0h10v4H22v-4z" />
                  </svg>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-500 font-extrabold uppercase">Confirmed Stay</p>
                    <p className="font-black text-slate-900 mt-0.5">{selectedStay?.name}</p>
                    <p className="text-xs text-slate-500">₹{selectedStay?.pricePerNight}/night × {nights}N</p>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-500 font-extrabold uppercase">Transit Mode</p>
                    <p className="font-black text-slate-900 mt-0.5">{selectedTransport?.name}</p>
                    <p className="text-xs text-slate-500">₹{selectedTransport?.price} × {travelerCount} pax</p>
                  </div>
                </div>

                {/* Travelers Manager */}
                <div className="border-t border-dashed border-slate-200 pt-4">
                  <p className="text-xs font-extrabold uppercase text-slate-500 mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-blue-600" /> Squad ({travelerCount})
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2.5">
                    {activeTrip.travelers.map((person) => (
                      <span key={person} className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                        {person}
                        {activeTrip.travelers.length > 1 && (
                          <button
                            onClick={() => updateActiveTrip({ travelers: activeTrip.travelers.filter((t) => t !== person) })}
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
                      className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                    <button
                      onClick={() => {
                        if (!newTraveler.trim()) return;
                        updateActiveTrip({ travelers: [...activeTrip.travelers, newTraveler.trim()] });
                        setNewTraveler("");
                      }}
                      className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    onClick={copySummary}
                    className="py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Share on WhatsApp"}
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Print / Save PDF
                  </button>
                </div>
              </div>
            </div>

            {/* Splitwise Style Expense Tracker */}
            <div className="lg:col-span-6 bg-white rounded-3xl shadow-lg border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-blue-600" /> Group Expense Split
                </h3>
                <span className="text-xs font-extrabold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                  Pool: ₹{extraExpensesTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <form onSubmit={addExpense} className="grid grid-cols-12 gap-2">
                <input
                  value={expenseForm.title}
                  onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                  placeholder="Item (e.g. Cafe Dinner)"
                  className="col-span-5 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
                <input
                  type="number"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  placeholder="₹ Amt"
                  className="col-span-3 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
                <select
                  value={expenseForm.paidBy || activeTrip.travelers[0]}
                  onChange={(e) => setExpenseForm({ ...expenseForm, paidBy: e.target.value })}
                  className="col-span-2 px-1.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {activeTrip.travelers.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <button type="submit" className="col-span-2 bg-blue-600 text-white rounded-xl text-xs font-extrabold">
                  Add
                </button>
              </form>

              {/* Individual Net Balances */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {personBalances.map((b) => (
                  <div key={b.person} className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-center">
                    <p className="text-xs font-bold text-slate-700 truncate">{b.person}</p>
                    <p className={`text-xs font-black mt-0.5 ${b.net >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {b.net >= 0 ? `+₹${b.net}` : `-₹${Math.abs(b.net)}`}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {activeTrip.expenses.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{exp.title}</span>
                      <span className="text-slate-500"> • {exp.paidBy}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-900">₹{exp.amount}</span>
                      <button
                        onClick={() => updateActiveTrip({ expenses: activeTrip.expenses.filter((e) => e.id !== exp.id) })}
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
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-sky-400 mb-2.5 flex items-center gap-1.5">
                  <Wallet className="w-4 h-4" /> Who Owes Whom (Auto-Settled)
                </h4>
                {settlements.length === 0 ? (
                  <p className="text-xs text-slate-300">All group expenses are evenly balanced!</p>
                ) : (
                  <div className="space-y-2">
                    {settlements.map((s) => {
                      const isSettled = (activeTrip.settledKeys || []).includes(s.key);
                      return (
                        <div key={s.key} className="flex items-center justify-between text-xs bg-white/10 px-3 py-2 rounded-xl">
                          <span className={isSettled ? "line-through text-slate-400" : ""}>
                            <strong>{s.from}</strong> pays <strong>{s.to}</strong>{" "}
                            <span className="text-emerald-400 font-black">₹{s.amount.toLocaleString("en-IN")}</span>
                          </span>
                          <button
                            onClick={() => {
                              const prev = activeTrip.settledKeys || [];
                              updateActiveTrip({
                                settledKeys: isSettled ? prev.filter((k) => k !== s.key) : [...prev, s.key],
                              });
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold ${
                              isSettled ? "bg-emerald-500 text-white" : "bg-white/20 hover:bg-white/30 text-white"
                            }`}
                          >
                            {isSettled ? "Paid ✓" : "Mark Paid"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Summary Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl px-4 py-3 z-40">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase text-slate-500">Total Trip Estimate</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-slate-900">₹{grandTotal.toLocaleString("en-IN")}</span>
                <span className="text-xs font-bold text-slate-500">(₹{perPerson.toLocaleString("en-IN")}/person)</span>
              </div>
            </div>
            <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${isOverBudget ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
              {isOverBudget ? "Over Budget" : "Within Budget"}
            </span>
          </div>

          <button
            onClick={() => {
              const order = ["packages", "stays", "transport", "planner", "packing", "pass"];
              setActiveTab(order[(order.indexOf(activeTab) + 1) % order.length]);
            }}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-xl font-extrabold text-sm shadow-md transition"
          >
            {activeTab === "pass" ? "Back to Explore" : "Next Step →"}
          </button>
        </div>
      </div>

      {/* Activity Modal */}
      {showActivityModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={saveActivity} className="bg-white rounded-3xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg">{editingActivity ? "Edit Slot" : `Add Activity (Day ${selectedDay})`}</h3>
              <button type="button" onClick={() => setShowActivityModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input required value={actForm.title} onChange={(e) => setActForm({ ...actForm, title: e.target.value })} placeholder="Activity Title" className="w-full px-3.5 py-2.5 border rounded-xl text-sm font-semibold" />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500">Start</label>
                <input type="time" required value={actForm.start} onChange={(e) => setActForm({ ...actForm, start: e.target.value })} className="w-full px-3 py-2 border rounded-xl text-sm mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">End</label>
                <input type="time" required value={actForm.end} onChange={(e) => setActForm({ ...actForm, end: e.target.value })} className="w-full px-3 py-2 border rounded-xl text-sm mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select value={actForm.category} onChange={(e) => setActForm({ ...actForm, category: e.target.value })} className="px-3 py-2 border rounded-xl text-sm">
                <option value="Sightseeing">Sightseeing</option>
                <option value="Adventure">Adventure</option>
                <option value="Food">Food</option>
                <option value="Explore">Explore</option>
              </select>
              <input type="number" value={actForm.cost} onChange={(e) => setActForm({ ...actForm, cost: e.target.value })} placeholder="₹ Cost/person" className="px-3 py-2 border rounded-xl text-sm" />
            </div>
            <input value={actForm.indoorAlt} onChange={(e) => setActForm({ ...actForm, indoorAlt: e.target.value })} placeholder="Indoor Rain Backup (Optional)" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <input type="checkbox" checked={actForm.outdoor} onChange={(e) => setActForm({ ...actForm, outdoor: e.target.checked })} />
              Outdoor Activity (Flagged during Rain Alert)
            </label>
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold rounded-xl text-sm">Save Activity</button>
          </form>
        </div>
      )}

      {/* Custom Stay Modal */}
      {showCustomStayModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={addCustomStay} className="bg-white rounded-3xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg">Add Custom Stay</h3>
              <button type="button" onClick={() => setShowCustomStayModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input required value={stayForm.name} onChange={(e) => setStayForm({ ...stayForm, name: e.target.value })} placeholder="Hotel / Hostel Name" className="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={stayForm.type} onChange={(e) => setStayForm({ ...stayForm, type: e.target.value })} className="px-3 py-2 border rounded-xl text-sm">
                <option value="Hostel">Hostel</option>
                <option value="Hotel">Hotel</option>
                <option value="Luxury">Luxury</option>
              </select>
              <input type="number" required value={stayForm.pricePerNight} onChange={(e) => setStayForm({ ...stayForm, pricePerNight: e.target.value })} placeholder="₹ Price / Night" className="px-3 py-2 border rounded-xl text-sm" />
            </div>
            <input value={stayForm.perks} onChange={(e) => setStayForm({ ...stayForm, perks: e.target.value })} placeholder="Perks (e.g. Breakfast, Wi-Fi)" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold rounded-xl text-sm">Save & Select Stay</button>
          </form>
        </div>
      )}

      {/* Custom Transport Modal */}
      {showCustomTransportModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={addCustomTransport} className="bg-white rounded-3xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg">Add Custom Transport</h3>
              <button type="button" onClick={() => setShowCustomTransportModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <select value={transForm.mode} onChange={(e) => setTransForm({ ...transForm, mode: e.target.value })} className="w-full px-3 py-2 border rounded-xl text-sm">
              <option value="Train">Train</option>
              <option value="Bus">Bus</option>
              <option value="Flight">Flight</option>
            </select>
            <input required value={transForm.name} onChange={(e) => setTransForm({ ...transForm, name: e.target.value })} placeholder="Train / Bus / Flight Name" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" required value={transForm.price} onChange={(e) => setTransForm({ ...transForm, price: e.target.value })} placeholder="₹ Ticket Price" className="px-3 py-2 border rounded-xl text-sm" />
              <input value={transForm.duration} onChange={(e) => setTransForm({ ...transForm, duration: e.target.value })} placeholder="Duration (e.g. 6h 30m)" className="px-3 py-2 border rounded-xl text-sm" />
            </div>
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold rounded-xl text-sm">Save & Select Ticket</button>
          </form>
        </div>
      )}
    </div>
  );
}