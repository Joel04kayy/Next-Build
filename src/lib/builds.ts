// Every build shown in the "Our Builds" gallery.
// Photos live in /public/images/builds/custom-pcs/NextBuild<id>-<n>.jpg,
// numbered 1..photos. To add a build, drop its photos in that folder and
// add an entry here with the matching id and photo count.

export type BuildCategory = "custom-pcs" | "setups" | "simrigs"

export interface Build {
  id: number
  title: string
  category: BuildCategory
  image: string
  photos: number
  specs: string[]
  price: string
  description: string
  features: string[]
  performance: {
    gaming: string
    productivity: string
    cooling: string
    noise: string
  }
  dimensions: string
  weight: string
  warranty: string
}

export const categories: { id: "all" | BuildCategory; name: string }[] = [
  { id: "all", name: "All" },
  { id: "custom-pcs", name: "Custom PCs" },
  { id: "setups", name: "Setups" },
  { id: "simrigs", name: "Sim Rigs" },
]

export function photoPath(build: Pick<Build, "id">, index: number) {
  return `/images/builds/custom-pcs/NextBuild${build.id}-${index + 1}.jpg`
}

export const builds: Build[] = [
  {
    id: 1,
    title: "High-End Gaming Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild1-1.jpg",
    specs: [
      "RTX 4080 SUPER",
      "i9-13900K",
      "64GB DDR5-6000",
      "1TB NVMe"
    ],
    price: "$3,850",
    description: "The ultimate gaming and content creation powerhouse. Perfect for 4K gaming, streaming, video editing, and professional workloads. This build delivers exceptional performance for competitive gaming, content creation, and demanding productivity tasks.",
    features: [
      "RTX 4080 SUPER 16GB",
      "Intel i9-13900K 24-Core",
      "64GB DDR5-6000 RGB",
      "NZXT Kraken Elite 360 AIO",
      "Vertical GPU Mount",
      "Custom RGB Lighting",
      "Premium Cable Management"
    ],
    performance: {
      gaming: "4K Ultra Settings",
      productivity: "Exceptional",
      cooling: "Liquid Cooling + RGB Fans",
      noise: "Quiet Operation"
    },
    dimensions: "18\" x 8\" x 18\"",
    weight: "35 lbs",
    warranty: "3 Years",
    photos: 4
  },
  {
    id: 2,
    title: "AMD Gaming Setup",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild2-1.jpg",
    specs: [
      "RTX 4070 Ti",
      "Ryzen 5 7600X3D",
      "32GB DDR5-6000",
      "6.5TB Storage"
    ],
    price: "$3,070",
    description: "High-performance AMD gaming setup with massive storage capacity. Perfect for gaming, content creation, and data-intensive tasks. Features the latest Ryzen X3D technology for exceptional gaming performance and multiple storage drives for maximum capacity.",
    features: [
      "RTX 4070 Ti 12GB",
      "AMD Ryzen 5 7600X3D 6-Core",
      "32GB DDR5-6000 RGB",
      "be quiet! Light Loop AIO",
      "6.5TB Total Storage",
      "1000W Platinum PSU"
    ],
    performance: {
      gaming: "1440p Ultra Settings",
      productivity: "Excellent",
      cooling: "Liquid Cooling + Silent Fans",
      noise: "Whisper Quiet"
    },
    dimensions: "20\" x 9\" x 19\"",
    weight: "32 lbs",
    warranty: "3 Years",
    photos: 6
  },
  {
    id: 3,
    title: "AMD X3D Gaming Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild3-1.jpg",
    specs: [
      "RX 7900 XTX",
      "Ryzen 7 9800X3D",
      "32GB DDR5-6400",
      "1TB NVMe"
    ],
    price: "$2,500",
    description: "High-performance AMD gaming build featuring the latest Ryzen 7 9800X3D processor and RX 7900 XTX graphics. Perfect for 4K gaming, content creation, and competitive esports. Built in the stunning Lian Li O11 Vision Compact case with premium RGB lighting.",
    features: [
      "RX 7900 XTX 24GB",
      "AMD Ryzen 7 9800X3D 8-Core",
      "32GB DDR5-6400 RGB",
      "Lian Li Galahad II LCD AIO",
      "Lian Li O11 Vision Case",
      "1000W Platinum PSU",
      "Premium RGB Lighting",
      "Premium Cable Management"
    ],
    performance: {
      gaming: "4K Ultra Settings",
      productivity: "Excellent",
      cooling: "LCD AIO + RGB Fans",
      noise: "Quiet Operation"
    },
    dimensions: "18\" x 8\" x 17\"",
    weight: "30 lbs",
    warranty: "3 Years",
    photos: 3
  },
  {
    id: 4,
    title: "HYTE Y70 Touch Build",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild4-1.jpg",
    specs: [
      "RTX 4080 SUPER 16GB",
      "AMD Ryzen 7 7800X3D",
      "64GB DDR5-6400",
      "4TB NVMe SSD"
    ],
    price: "$3,850",
    description: "Premium gaming build featuring the stunning HYTE Y70 Touch case with integrated touchscreen display. Perfect for content creation, streaming, and high-end gaming with exceptional performance and aesthetics.",
    features: [
      "HYTE Y70 Touch Case",
      "Integrated Touch Display",
      "RTX 4080 SUPER 16GB",
      "AMD Ryzen 7 7800X3D",
      "64GB DDR5-6400 Royal",
      "NZXT Kraken Elite 360 RGB",
      "4TB Total Storage",
      "1000W Gold PSU",
      "Premium RGB Fans"
    ],
    performance: {
      gaming: "4K Ultra Settings",
      productivity: "Exceptional",
      cooling: "RGB AIO + Premium Fans",
      noise: "Quiet Operation"
    },
    dimensions: "20\" x 9\" x 19\"",
    weight: "35 lbs",
    warranty: "3 Years",
    photos: 2
  },
  {
    id: 5,
    title: "Ultimate RTX 5090 Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild5-1.jpg",
    specs: [
      "RTX 5090 32GB",
      "AMD Ryzen 7 9800X3D",
      "64GB DDR5-6400",
      "14TB NVMe SSD"
    ],
    price: "$4,200",
    description: "The ultimate high-end gaming and content creation powerhouse featuring the latest RTX 5090 and Ryzen 7 9800X3D. This build delivers exceptional performance for 4K gaming, professional content creation, and demanding workloads with massive storage capacity.",
    features: [
      "RTX 5090 32GB Founders Edition",
      "AMD Ryzen 7 9800X3D 8-Core",
      "64GB DDR5-6400 Dominator RGB",
      "be quiet! Light Loop AIO",
      "14TB Total Storage (4x Samsung 990 Pro)",
      "1200W Platinum PSU",
      "be quiet! Light Base 600 LX",
      "Premium RGB Lighting",
      "Thermal Grizzly Kryonaut"
    ],
    performance: {
      gaming: "4K Ultra 120fps",
      productivity: "Exceptional",
      cooling: "Premium AIO + Silent Fans",
      noise: "Whisper Quiet"
    },
    dimensions: "18\" x 8\" x 18\"",
    weight: "38 lbs",
    warranty: "3 Years",
    photos: 9
  },
  {
    id: 6,
    title: "Intel RTX 4090 Build",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild6-1.jpg",
    specs: [
      "RTX 4090 24GB",
      "Intel Core i9-13900K",
      "64GB DDR5-6800",
      "2.5TB NVMe SSD"
    ],
    price: "$5,600",
    description: "High-performance Intel-based gaming build featuring the powerful RTX 4090 and Intel Core i9-13900K. Perfect for 4K gaming, content creation, and professional workloads with exceptional performance and premium RGB lighting.",
    features: [
      "Asus ROG STRIX RTX 4090 24GB",
      "Intel Core i9-13900K 24-Core",
      "64GB DDR5-6800 Dominator RGB",
      "Corsair iCUE H150i Elite LCD",
      "2.5TB Total Storage",
      "1200W Platinum PSU",
      "Corsair iCUE 5000X RGB",
      "Premium RGB Lighting",
      "Windows 11 Pro"
    ],
    performance: {
      gaming: "4K Ultra 120fps",
      productivity: "Exceptional",
      cooling: "LCD AIO + RGB Fans",
      noise: "Quiet Operation"
    },
    dimensions: "20\" x 9\" x 19\"",
    weight: "36 lbs",
    warranty: "3 Years",
    photos: 3
  },
  {
    id: 7,
    title: "AMD RX 7900 XTX Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild7-1.jpg",
    specs: [
      "RX 7900 XTX 24GB",
      "AMD Ryzen 7 5800X",
      "32GB DDR4-3600",
      "3.2TB NVMe SSD"
    ],
    price: "$1,600",
    description: "High-performance AMD-based gaming build featuring the powerful RX 7900 XTX and Ryzen 7 5800X. Perfect for 1440p and 4K gaming with excellent value for money and premium RGB lighting in the Lian Li O11D EVO case.",
    features: [
      "Sapphire NITRO+ RX 7900 XTX 24GB",
      "AMD Ryzen 7 5800X 8-Core",
      "32GB DDR4-3600 Trident Z Neo",
      "EK Nucleus AIO CR360 Dark",
      "3.2TB Total Storage",
      "850W Gold PSU",
      "Lian Li O11D EVO RGB",
      "Premium RGB Lighting",
      "Lian Li Uni Fan SL-Infinity"
    ],
    performance: {
      gaming: "1440p Ultra 120fps",
      productivity: "Excellent",
      cooling: "AIO + Premium Fans",
      noise: "Quiet Operation"
    },
    dimensions: "18\" x 8\" x 17\"",
    weight: "30 lbs",
    warranty: "3 Years",
    photos: 8
  },
  {
    id: 8,
    title: "Intel RTX 3070 Gaming Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild8-1.jpg",
    specs: [
      "RTX 3070 8GB",
      "Intel i9-11900K",
      "64GB DDR4-3600",
      "2TB NVMe SSD"
    ],
    price: "$811",
    description: "High-performance Intel-based gaming build featuring the Intel Core i9-11900K and RTX 3070. Perfect for 1440p gaming and content creation with excellent cooling and RGB lighting in the CiT DS360 case.",
    features: [
      "MSI RTX 3070 VENTUS 3X OC 8GB",
      "Intel Core i9-11900K 8-Core",
      "64GB DDR4-3600 Vengeance RGB Pro",
      "Thermalright Frozen Notte ARGB V2 AIO",
      "2TB Kingston NV3 NVMe SSD",
      "650W Bronze PSU",
      "CiT DS360 ATX Case",
      "Premium RGB Lighting",
      "Multiple Thermalright Fans"
    ],
    performance: {
      gaming: "1440p Ultra Settings",
      productivity: "Excellent",
      cooling: "Liquid Cooling + RGB Fans",
      noise: "Quiet Operation"
    },
    dimensions: "18\" x 8\" x 17\"",
    weight: "28 lbs",
    warranty: "3 Years",
    photos: 2
  },
  {
    id: 9,
    title: "AMD RTX 5080 Ultimate Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild9-1.jpg",
    specs: [
      "RTX 5080 16GB",
      "AMD Ryzen 7 9800X3D",
      "64GB DDR5-6000",
      "4TB NVMe SSD"
    ],
    price: "$2,994",
    description: "The ultimate high-end gaming and content creation powerhouse featuring the latest AMD Ryzen 7 9800X3D and RTX 5080. This build delivers exceptional performance for 4K gaming, professional content creation, and demanding workloads with premium components and stunning RGB lighting.",
    features: [
      "Asus ROG Astral OC RTX 5080 16GB",
      "AMD Ryzen 7 9800X3D 8-Core",
      "64GB DDR5-6000 Trident Z5 Neo RGB",
      "Lian Li Hydroshift LCD 360S AIO",
      "4TB Total Storage (2x Samsung 990 EVO Plus)",
      "1000W Platinum PSU",
      "Lian Li O11 Vision Compact",
      "Premium RGB Lighting",
      "WiFi 7 Connectivity"
    ],
    performance: {
      gaming: "4K Ultra 144fps",
      productivity: "Exceptional",
      cooling: "LCD AIO + Premium Fans",
      noise: "Whisper Quiet"
    },
    dimensions: "18\" x 8\" x 17\"",
    weight: "32 lbs",
    warranty: "3 Years",
    photos: 2
  },
  {
    id: 10,
    title: "Intel RTX 5070 Ti Premium Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild10-1.jpg",
    specs: [
      "RTX 5070 Ti 16GB",
      "Intel i7-14700K",
      "32GB DDR5-6000",
      "2TB NVMe SSD"
    ],
    price: "$2,106",
    description: "Premium Intel-based gaming and content creation build featuring the Intel Core i7-14700K and RTX 5070 Ti. This high-end configuration delivers exceptional performance for 1440p and 4K gaming with premium Lian Li components, wireless RGB fans, and a stunning secondary display.",
    features: [
      "PNY OC GeForce RTX 5070 Ti 16GB",
      "Intel Core i7-14700K 20-Core",
      "32GB DDR5-6000 Vengeance RGB",
      "TRYX PANORAMA SE ARGB 360mm AIO",
      "2TB Samsung 990 Pro NVMe SSD",
      "1000W Lian Li EDGE Platinum PSU",
      "Lian Li O11 VISION COMPACT Case",
      "Wireless Lian Li UNI Fan TL RGB",
      "8.8\" Secondary Display",
      "Lian Li Strimer Wireless Cables"
    ],
    performance: {
      gaming: "4K Ultra 120fps",
      productivity: "Excellent",
      cooling: "360mm AIO + Wireless RGB Fans",
      noise: "Silent Operation"
    },
    dimensions: "17\" x 8\" x 16\"",
    weight: "28 lbs",
    warranty: "3 Years",
    photos: 2
  },
  {
    id: 11,
    title: "AMD RTX 4090 Lamborghini Setup",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild11-1.jpg",
    specs: [
      "RTX 4090 24GB",
      "AMD Ryzen 7 7800X3D",
      "64GB DDR5-6000",
      "4TB NVMe SSD"
    ],
    price: "$6,241",
    description: "Ultimate Lamborghini-themed gaming setup featuring the AMD Ryzen 7 7800X3D and liquid-cooled RTX 4090. This premium configuration includes a complete gaming ecosystem with 45\" curved monitor, SteelSeries peripherals, and exclusive Lamborghini edition furniture for the ultimate gaming experience.",
    features: [
      "MSI SUPRIM LIQUID X RTX 4090 24GB",
      "AMD Ryzen 7 7800X3D 8-Core",
      "64GB DDR5-6000 Trident Z5 Neo",
      "Deepcool MYSTIQUE 360 AIO",
      "4TB Total Storage (2TB P3 Plus + 2TB MP700 PRO)",
      "1300W MSI MEG Ai1300P Platinum PSU",
      "Lian Li O11D EVO RGB Lamborghini Case",
      "LG 45GR95QE-B 45\" 240Hz Curved Monitor",
      "SteelSeries Apex Pro TKL Keyboard",
      "SteelSeries Rival 5 Mouse",
      "SecretLab Lamborghini Special Edition Chair",
      "SecretLab Magnus Pro Desk - Lamborghini Edition",
      "Lian Li Uni Fan SL-Infinity RGB Fans",
      "Windows 11 Home"
    ],
    performance: {
      gaming: "4K Ultra 120fps+",
      productivity: "Exceptional",
      cooling: "Liquid GPU + 360mm AIO",
      noise: "Whisper Quiet"
    },
    dimensions: "45\" Monitor + Full Desk Setup",
    weight: "Complete Setup",
    warranty: "3 Years",
    photos: 11
  },
  {
    id: 12,
    title: "AMD RTX 5080 Royal Build",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild12-1.jpg",
    specs: [
      "RTX 5080 16GB",
      "AMD Ryzen 7 9800X3D",
      "64GB DDR5-6000",
      "4TB NVMe SSD"
    ],
    price: "$3,214",
    description: "Premium AMD-based gaming and content creation build featuring the latest AMD Ryzen 7 9800X3D and RTX 5080. This high-end configuration delivers exceptional performance for 4K gaming and professional workloads with premium Lian Li components, wireless LCD fans, and a secondary display.",
    features: [
      "Zotac Solid OC GeForce RTX 5080 16GB",
      "AMD Ryzen 7 9800X3D 8-Core",
      "64GB DDR5-6000 Trident Z5 Royal Neo RGB",
      "TRYX PANORAMA SE ARGB 360mm AIO",
      "4TB Crucial T500 NVMe SSD",
      "1000W Lian Li EDGE Platinum PSU",
      "Lian Li O11 VISION COMPACT Case",
      "Lian Li UNI FAN TL LCD Wireless RGB",
      "8.8\" TURZX Secondary Display",
      "Gigabyte X870E AORUS PRO ICE Motherboard",
      "Premium RGB Lighting",
      "Wireless Fan Control"
    ],
    performance: {
      gaming: "4K Ultra 144fps",
      productivity: "Exceptional",
      cooling: "360mm AIO + LCD RGB Fans",
      noise: "Whisper Quiet"
    },
    dimensions: "17\" x 8\" x 16\"",
    weight: "28 lbs",
    warranty: "3 Years",
    photos: 6
  },
  {
    id: 13,
    title: "AMD RTX 5070 Ti White Setup",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild13-1.jpg",
    specs: [
      "RTX 5070 Ti 16GB",
      "AMD Ryzen 7 9800X3D",
      "32GB DDR5-6400",
      "2TB NVMe SSD"
    ],
    price: "$2,472",
    description: "Premium white-themed gaming setup featuring the AMD Ryzen 7 9800X3D and RTX 5070 Ti. This elegant configuration combines high-performance components with a stunning white aesthetic, featuring the HYTE Y70 case, Thermalright cooling, and custom white cable extensions for a clean, modern look.",
    features: [
      "Gigabyte AERO OC GeForce RTX 5070 Ti 16GB",
      "AMD Ryzen 7 9800X3D 8-Core",
      "32GB DDR5-6400 KLEVV CRAS V RGB",
      "Thermalright Wonder Vision 360 UB RGB White AIO",
      "2TB Patriot Viper VP4300 NVMe SSD",
      "850W ASRock Steel Legend PSU",
      "HYTE Y70 ATX Mid Tower Case",
      "Thermalright TL-C12CW-S White ARGB Fans",
      "Thermalright ARGB and Fan Hub",
      "White Braided Cable Extensions",
      "Gigabyte B650 AERO G Motherboard",
      "Windows 11 Home Retail"
    ],
    performance: {
      gaming: "4K Ultra 120fps",
      productivity: "Excellent",
      cooling: "360mm AIO + White ARGB Fans",
      noise: "Quiet Operation"
    },
    dimensions: "Full Setup Configuration",
    weight: "Complete Setup",
    warranty: "3 Years",
    photos: 6
  },
  {
    id: 14,
    title: "AMD RTX 5080 Vision Compact",
    category: "custom-pcs",
    image: "/images/builds/custom-pcs/NextBuild14-1.jpg",
    specs: [
      "RTX 5080 16GB",
      "AMD Ryzen 7 9800X3D",
      "32GB DDR5-6000",
      "4TB NVMe SSD"
    ],
    price: "$2,649",
    description: "High-performance AMD build in the Lian Li O11 Vision Compact featuring the Ryzen 7 9800X3D and RTX 5080. Optimized thermals with ARCTIC Liquid Freezer III Pro and modular daisy-chain fans.",
    features: [
      "NVIDIA GeForce RTX 5080 16GB Founders Edition",
      "AMD Ryzen 7 9800X3D 8-Core",
      "32GB DDR5-6000 Trident Z5 Neo RGB",
      "ARCTIC Liquid Freezer III Pro 360 AIO",
      "4TB WD Black SN850X NVMe SSD",
      "1000W Lian Li EDGE GOLD PSU",
      "Lian Li O11 Vision Compact Case",
      "Aisahorse Dawn 120mm ARGB Daisy-Chain Fans",
      "Windows 11 Pro",
      "Clean white-themed build"
    ],
    performance: {
      gaming: "4K Ultra 144fps",
      productivity: "Excellent",
      cooling: "360mm AIO + Modular Fans",
      noise: "Quiet"
    },
    dimensions: "17\" x 8\" x 16\"",
    weight: "28 lbs",
    warranty: "3 Years",
    photos: 7
  },
  {
    id: 15,
    title: "Corsair Link X870E Full Setup",
    category: "setups",
    image: "/images/builds/custom-pcs/NextBuild15-1.jpg",
    specs: [
      "Radeon RX 9070 XT 16GB",
      "AMD Ryzen 7 9800X3D",
      "64GB DDR5-6000",
      "12TB NVMe SSD"
    ],
    price: "$5,854.41",
    description: "Enthusiast Corsair iCUE Link ecosystem setup powered by Ryzen 7 9800X3D and Sapphire NITRO+ RX 9070 XT. Massive 12TB NVMe storage, premium X870E HERO platform, and extensive RGB cooling in the Corsair 6500X case.",
    features: [
      "Sapphire NITRO+ RX 9070 XT 16GB",
      "AMD Ryzen 7 9800X3D 8-Core",
      "64GB Corsair Dominator Titanium DDR5-6000",
      "Corsair iCUE LINK TITAN 360 RX LCD AIO",
      "Corsair HX1500i 1500W Platinum PSU",
      "12TB NVMe (2x 990 Pro 4TB + 9100 Pro 4TB)",
      "Corsair 6500X Case",
      "Corsair iCUE LINK LX120/LX140 RGB Fans",
      "Samsung Odyssey G8 34\" 175Hz Monitor",
      "Windows 11 Pro"
    ],
    performance: {
      gaming: "Ultrawide 1440p 175Hz",
      productivity: "Workstation-Class",
      cooling: "360mm LCD AIO + iCUE LINK",
      noise: "Quiet"
    },
    dimensions: "Full Setup Configuration",
    weight: "Complete Setup",
    warranty: "3 Years",
    photos: 7
  }
]
