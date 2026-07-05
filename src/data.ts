import { MenuItem, Testimonial, StatCard, GalleryItem, WhyChooseItem } from "./types";
import heroBg from "./assets/images/mithila_luxury_hero_1783276150428.jpg";
import vegThali from "./assets/images/mithila_veg_thali_1783276164124.jpg";
import tandooriChicken from "./assets/images/mithila_tandoori_chicken_1783276180619.jpg";
import masalaDosa from "./assets/images/mithila_masala_dosa_1783276195776.jpg";

export const BRAND_NAME = "Mithila Test Restaurant";
export const TAGLINE = "Authentic Taste of Mithila | Pure Veg & Non-Veg Delights";
export const HERO_BG = heroBg;

export const CATEGORIES = [
  "All",
  "Veg Thali",
  "South Indian",
  "Biryani",
  "Tandoori Chicken",
  "Butter Chicken",
  "Paneer Special",
  "Dosa",
  "Idli",
  "Paratha",
  "Rolls",
  "Pizza",
  "Chinese"
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Mithila Royal Veg Thali",
    category: "Veg Thali",
    description: "An authentic, heritage platter featuring steaming basmati rice, dal tadka, paneer butter masala, seasonal veg, fresh chapatis, salad, yogurt, papad, and a warm gulab jamun.",
    price: 250,
    image: vegThali,
    isVeg: true,
    isPopular: true,
    isChefSpecial: true
  },
  {
    id: "m2",
    name: "Sizzling Tandoori Chicken Platter",
    category: "Tandoori Chicken",
    description: "Succulent whole chicken bone-in legs, marinated overnight in hung curd and fresh ground spices, roasted to a smoky perfection in our traditional clay tandoor.",
    price: 320,
    image: tandooriChicken,
    isVeg: false,
    isPopular: true,
    isChefSpecial: true
  },
  {
    id: "m3",
    name: "Classic Masala Dosa",
    category: "Dosa",
    description: "Crispy, golden-brown crepe made from fermented rice batter, stuffed with a spiced potato mash, served with fresh coconut chutney, tomato chutney, and hot sambar.",
    price: 130,
    image: masalaDosa,
    isVeg: true,
    isPopular: true
  },
  {
    id: "m4",
    name: "Royal Hyderabadi Dum Biryani",
    category: "Biryani",
    description: "Fragrant, long-grain basmati rice layered with marinated chicken, saffron, caramelised onions, and fresh mint, slow-cooked in a sealed handi.",
    price: 280,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600",
    isVeg: false,
    isPopular: true,
    isChefSpecial: true
  },
  {
    id: "m5",
    name: "Signature Butter Chicken",
    category: "Butter Chicken",
    description: "Tender tandoori chicken pieces cooked in a rich, creamy tomato gravy sweetened with a touch of honey, infused with butter and kasuri methi.",
    price: 290,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600",
    isVeg: false,
    isPopular: true
  },
  {
    id: "m6",
    name: "Paneer Tikka Butter Masala",
    category: "Paneer Special",
    description: "Grilled cubes of fresh cottage cheese, bell peppers, and onions simmered in a luscious cashew-tomato gravy topped with fresh cream.",
    price: 240,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  },
  {
    id: "m7",
    name: "Soft Steamed Idli Sambar",
    category: "Idli",
    description: "Fluffy, pillowy-soft steamed rice cakes served with our signature piping-hot lentil sambar and homemade coconut chutney.",
    price: 80,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  },
  {
    id: "m8",
    name: "Aloo Laccha Paratha Combo",
    category: "Paratha",
    description: "Crispy, multi-layered wheat bread stuffed with a spiced potato mash, served with fresh pickle, homemade butter, and cool dahi.",
    price: 110,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  },
  {
    id: "m9",
    name: "Paneer Kathi Roll",
    category: "Rolls",
    description: "A flaky lachha paratha wrapped around skewered paneer tikka, spicy green chutney, thinly sliced onions, and fresh lemon juice.",
    price: 140,
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  },
  {
    id: "m10",
    name: "Indian Spicy Chicken Pizza",
    category: "Pizza",
    description: "Hand-tossed thin crust pizza topped with spicy tandoori chicken chunks, bell peppers, golden onions, and a thick layer of premium mozzarella.",
    price: 260,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600",
    isVeg: false,
    isPopular: false
  },
  {
    id: "m11",
    name: "Szechuan Hakka Noodles",
    category: "Chinese",
    description: "Wok-tossed noodles with crunchy vegetables, baby corn, green onions, and hot Szechuan sauce with customized spice level.",
    price: 160,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  },
  {
    id: "m12",
    name: "Paneer Veggie Pizza",
    category: "Pizza",
    description: "Stone-baked pizza topped with marinated paneer cubes, sweet corn, black olives, crisp onions, and premium mozzarella.",
    price: 240,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=600",
    isVeg: true,
    isPopular: false
  }
];

export const STATS: StatCard[] = [
  {
    id: "stat1",
    number: "10+",
    label: "Years of Culinary Legacy",
    icon: "Award"
  },
  {
    id: "stat2",
    number: "50,000+",
    label: "Satisfied Customers Served",
    icon: "Users"
  },
  {
    id: "stat3",
    number: "100+",
    label: "Gourmet Recipes & Delights",
    icon: "Utensils"
  },
  {
    id: "stat4",
    number: "100%",
    label: "Freshly Sourced Daily",
    icon: "Leaf"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ravi Shankar Jha",
    rating: 5,
    text: "The Royal Veg Thali represents the true rich flavors of Mithila! The consistency and quality is exceptional, making it a regular choice for my family gatherings. A must-visit place in Jhanjharpur.",
    location: "Darbhanga, Bihar",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t2",
    name: "Anjali Mishra",
    rating: 5,
    text: "Absolutely stunning. The Biryani and Tandoori chicken are slow-cooked perfectly. The rich, smoky flavor from the clay tandoor and the luxurious ambiance of the restaurant is spectacular.",
    location: "Jhanjharpur Main, Bihar",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t3",
    name: "Amit Kumar",
    rating: 5,
    text: "I was highly impressed with their quick service, professional behavior, and extreme hygiene. Their kitchen is sparkling clean, and they have excellent parking spaces. High quality is maintained daily.",
    location: "Madhubani, Bihar",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t4",
    name: "Sweta Singh",
    rating: 5,
    text: "The blend of traditional Indian recipes and modern presentation here is breathtaking. Best family restaurant in the Bazaar Samiti region. Crisp hot Dosas and rich Butter Chicken are heavily recommended!",
    location: "Purani Bazaar, Jhanjharpur",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150"
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "w1",
    title: "Fresh Ingredients",
    description: "We use organic herbs and locally sourced fresh vegetables daily to maintain premium standards.",
    icon: "Leaf"
  },
  {
    id: "w2",
    title: "Authentic Taste",
    description: "Our recipes are passed down through generations to capture true traditional Indian essence.",
    icon: "UtensilsCrossed"
  },
  {
    id: "w3",
    title: "Family Dining",
    description: "A pleasant, welcoming, and high-end air-conditioned ambiance designed for complete comfort.",
    icon: "Heart"
  },
  {
    id: "w4",
    title: "Fast Service",
    description: "Enjoy your favorites delivered piping-hot to your table with minimum waiting times.",
    icon: "Clock"
  },
  {
    id: "w5",
    title: "Affordable Pricing",
    description: "Experience 5-star taste and premium hospitality at competitive local rates.",
    icon: "Tag"
  },
  {
    id: "w6",
    title: "Clean Kitchen",
    description: "We adhere strictly to WHO safety protocols with routine deep cleaning of cooking sections.",
    icon: "Sparkles"
  },
  {
    id: "w7",
    title: "Parking Available",
    description: "Worry-free visiting with a spacious, dedicated, secured car and two-wheeler parking.",
    icon: "Car"
  },
  {
    id: "w8",
    title: "Takeaway Available",
    description: "Perfectly packed boxes to seal the premium aroma for your sweet home dining experience.",
    icon: "ShoppingBag"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Mithila Royal Feast",
    category: "Signature Dishes",
    image: vegThali
  },
  {
    id: "g2",
    title: "Sizzling Tandoor",
    category: "Kitchen Live",
    image: tandooriChicken
  },
  {
    id: "g3",
    title: "Gourmet Masala Dosa",
    category: "Signature Dishes",
    image: masalaDosa
  },
  {
    id: "g4",
    title: "Luxury Dining Lounge",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g5",
    title: "Mughlai Saffron Rice",
    category: "Signature Dishes",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g6",
    title: "Saffron Desserts",
    category: "Traditional Dishes",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g7",
    title: "Sparkling Kitchen Counters",
    category: "Kitchen Live",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "g8",
    title: "Authentic Family Gathering",
    category: "Customers",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600"
  }
];

export const CHEF_INFO = {
  name: "Master Chef Ram Chandra",
  title: "Head Culinary Artist",
  quote: "Cooking is an act of love, art, and heritage. In Mithila Test Restaurant, we bring the ancient traditions of slow clay-tandoor roasting and handcrafted spices, preserving authenticity in every bite.",
  description: "Chef Ram Chandra has over 15 years of experience in renowned 5-star hotels across India, specializing in traditional North Indian curries, delicate South Indian fermentation, and Mithila regional flavors.",
  image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600"
};

export const CONTACT_INFO = {
  address: "Bazaar Samiti Road, Purani Bazaar, Jhanjharpur, Bihar",
  phones: ["7004883262", "9709781908", "8789491924"],
  primaryPhone: "7004883262",
  whatsapp: "9709781908",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.2811440755914!2d86.27306237592476!3d26.270415377033578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edcd0f0eb621c5%3A0xe5a66699fcbfb8cf!2sJhanjharpur%2C%20Bihar%20847404!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  directionsUrl: "https://maps.google.com/?q=Jhanjharpur+Bihar"
};
