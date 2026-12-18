const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const heroSlides = [
  {
    image: img("photo-1528360983277-13d401cdc186", 2400),
    place: "Kyoto at Dusk",
    country: "Japan",
    text: "Ancient streets, lantern light and a slower rhythm — experience the timeless heart of Japan.",
  },
  {
    image: img("photo-1570077188670-e3a8d69ac5ff", 2400),
    place: "Santorini Blue Hour",
    country: "Greece",
    text: "Whitewashed villages above a glowing caldera, made for long and unhurried evenings.",
  },
  {
    image: img("photo-1506905925346-21bda4d32df4", 2400),
    place: "Swiss Alps Sunrise",
    country: "Switzerland",
    text: "Silent peaks, crisp air and first light spilling across the highest ridges.",
  },
  {
    image: img("photo-1507525428034-b723cf961d3e", 2400),
    place: "Maldives Lagoon",
    country: "Maldives",
    text: "Glass-clear water, private villas and a horizon that turns to gold at sunset.",
  },
];

// Paste a YouTube embed link here (e.g. "https://www.youtube.com/embed/VIDEO_ID") for the Watch Film button
export const heroFilm = "";

export const heroStats = [
  { value: 85, label: "Countries" },
  { value: 1200, label: "Journeys", suffix: "+" },
  { value: 4.9, label: "Rating", decimals: 1 },
];

export const heroFeatures = [
  { icon: "culture", title: "Culture", text: "Heritage, art and living local traditions." },
  { icon: "nature", title: "Nature", text: "Mountains, oceans and wild escapes." },
  { icon: "wellness", title: "Wellness", text: "Spas, fine food and a slower pace." },
];

export const destinations = [
  { name: "Santorini", country: "Greece", tag: "Islands", price: 2450, rating: 4.9, days: 7, image: img("photo-1570077188670-e3a8d69ac5ff", 1200) },
  { name: "Kyoto", country: "Japan", tag: "Culture", price: 3200, rating: 4.9, days: 9, image: img("photo-1493976040374-85c8e12f0c0e", 1200) },
  { name: "Bali", country: "Indonesia", tag: "Islands", price: 1890, rating: 4.8, days: 8, image: img("photo-1537996194471-e657df975ab4", 1200) },
  { name: "Dubai", country: "UAE", tag: "City", price: 2780, rating: 4.8, days: 5, image: img("photo-1512453979798-5ea266f8880c", 1200) },
  { name: "Swiss Alps", country: "Switzerland", tag: "Mountains", price: 3650, rating: 5.0, days: 6, image: img("photo-1531366936337-7c912a4589a7", 1200) },
  { name: "Amalfi Coast", country: "Italy", tag: "Coastal", price: 3100, rating: 4.9, days: 7, image: img("photo-1533105079780-92b9be482077", 1200) },
];

export const filters = ["All", "Islands", "Mountains", "Culture", "City", "Coastal"];

export const experiences = [
  { icon: "✦", title: "Private Villas", text: "Hand-picked residences with butler service, private pools and breathtaking views." },
  { icon: "◈", title: "Curated Itineraries", text: "Every day is designed around you by destination experts who know the hidden corners." },
  { icon: "❖", title: "Seamless Journeys", text: "Flights, transfers and stays woven together, with 24/7 concierge on call." },
  { icon: "✧", title: "Authentic Encounters", text: "Meet local artisans, chefs and guides for moments no guidebook can offer." },
];

export const gallery = [
  { image: img("photo-1469854523086-cc02fe5d8800", 1000), span: "row-span-2" },
  { image: img("photo-1476514525535-07fb3b4ae5f1", 1000), span: "" },
  { image: img("photo-1488646953014-85cb44e25828", 1000), span: "" },
  { image: img("photo-1433838552652-f9a46b332c40", 1000), span: "row-span-2" },
  { image: img("photo-1499793983690-e29da59ef1c2", 1000), span: "" },
  { image: img("photo-1530789253388-582c481c54b0", 1000), span: "" },
];

export const testimonials = [
  { name: "Isabella Romano", role: "Honeymoon · Amalfi", quote: "Every detail felt effortless. Wanderluxe turned our honeymoon into something we will talk about for the rest of our lives.", avatar: img("photo-1494790108377-be9c29b29330", 200) },
  { name: "James Whitfield", role: "Family trip · Kyoto", quote: "From the private tea ceremony to the quiet ryokan, it was pure magic. The planning was flawless.", avatar: img("photo-1500648767791-00dcc994a43e", 200) },
  { name: "Aarav Mehta", role: "Anniversary · Maldives", quote: "Our overwater villa and sunset dinner were beyond anything we imagined. Truly world-class service.", avatar: img("photo-1507003211169-0a1dd7228f2d", 200) },
];

export const stats = [
  { value: "12k+", label: "Happy Travellers" },
  { value: "85", label: "Countries" },
  { value: "15", label: "Years of Craft" },
  { value: "4.9", label: "Average Rating" },
];