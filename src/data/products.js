export const products = [
    {
        id: 'p1',
        name: 'Sony WH-1000XM5 Wireless Headphones',
        price: 349.99,
        description: 'Industry-leading noise cancellation with Auto NC Optimizer. Crystal-clear hands-free calling with 4 beamforming microphones. Up to 30 hours of battery life with quick charging. Exceptionally comfortable and lightweight design for all-day wear.',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80',
        features: ['Active Noise Cancellation', 'Hi-Res Audio', '30h Battery Life', 'Multipoint Connection', 'Touch Controls'],
        category: 'Audio',
        rating: 4.8
    },
    {
        id: 'p2',
        name: 'Mechanical Gaming Keyboard RGB',
        price: 189.50,
        description: 'Premium mechanical keyboard with hot-swappable switches, per-key RGB backlighting, and a durable aluminum frame. Designed for both gamers and professionals who demand precision and style.',
        image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80',
        features: ['Hot-swappable Switches', 'Aluminum Frame', 'Per-key RGB', 'USB-C', 'PBT Keycaps'],
        category: 'Peripherals',
        rating: 4.7
    },
    {
        id: 'p3',
        name: 'Apple Watch Ultra 2',
        price: 799.00,
        description: 'The most rugged and capable Apple Watch ever. With a 49mm titanium case, precision dual-frequency GPS, up to 36 hours of battery life, and the brightest Apple display ever at 3,000 nits.',
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
        features: ['Titanium Case', 'Dual-Frequency GPS', '36h Battery', 'Water Resistant 100m', 'Action Button'],
        category: 'Wearables',
        rating: 4.9
    },
    {
        id: 'p4',
        name: 'MacBook Pro 16" M3 Max',
        price: 3499.99,
        description: 'Supercharged by M3 Max chip with up to 16-core CPU and 40-core GPU. Stunning 16.2-inch Liquid Retina XDR display. Up to 22 hours of battery life. The ultimate pro laptop for demanding workflows.',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
        features: ['M3 Max Chip', '16.2" Liquid Retina XDR', '36GB Unified Memory', '22h Battery Life', 'MagSafe Charging'],
        category: 'Computers',
        rating: 4.9
    },
    {
        id: 'p5',
        name: 'Sony Alpha A7 IV Mirrorless Camera',
        price: 2498.00,
        description: 'Full-frame 33MP Exmor R CMOS sensor with BIONZ XR processing engine. Real-time Eye AF for humans, animals, and birds. 4K 60p video recording. The perfect hybrid camera for photo and video creators.',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
        features: ['33MP Full-Frame Sensor', '4K 60fps Video', 'Real-time Eye AF', '10fps Burst', '5-Axis Stabilization'],
        category: 'Cameras',
        rating: 4.8
    },
    {
        id: 'p6',
        name: 'iPad Pro 12.9" M2',
        price: 1099.00,
        description: 'The ultimate iPad experience. Featuring the M2 chip, a breathtaking Liquid Retina XDR display, superfast wireless connectivity, and Apple Pencil hover. Powerful enough to replace your laptop.',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
        features: ['M2 Chip', '12.9" Liquid Retina XDR', 'Apple Pencil Hover', 'Thunderbolt/USB 4', 'Face ID'],
        category: 'Tablets',
        rating: 4.7
    },
    {
        id: 'p7',
        name: 'AirPods Pro 2nd Generation',
        price: 249.00,
        description: 'Rebuilt from the sound up. Featuring the Apple H2 chip, Adaptive Transparency, personalized Spatial Audio, and up to 2x more Active Noise Cancellation than the previous generation.',
        image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80',
        features: ['H2 Chip', 'Adaptive Transparency', '2x ANC', 'Spatial Audio', 'MagSafe Charging Case'],
        category: 'Audio',
        rating: 4.8
    },
    {
        id: 'p8',
        name: 'Samsung 49" Odyssey OLED G9',
        price: 1799.99,
        description: 'The world\'s first Dual UHD OLED gaming monitor. 49-inch super ultrawide display with 5120x1440 resolution, 240Hz refresh rate, and 0.03ms response time. True blacks and infinite contrast for the ultimate immersive experience.',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
        features: ['49" OLED Curved', '5120x1440 Resolution', '240Hz Refresh Rate', '0.03ms Response', 'AMD FreeSync Premium Pro'],
        category: 'Monitors',
        rating: 4.6
    },
    {
        id: 'p9',
        name: 'DJI Mavic 3 Pro Drone',
        price: 2199.00,
        description: 'The first DJI drone with a triple-camera system featuring a 4/3 CMOS Hasselblad camera. 43-min max flight time. Omnidirectional obstacle sensing. Capture stunning aerial footage like never before.',
        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80',
        features: ['Hasselblad Camera', '4/3 CMOS Sensor', '43-min Flight Time', 'Omnidirectional Sensing', '5.1K Video'],
        category: 'Drones',
        rating: 4.9
    },
    {
        id: 'p10',
        name: 'Logitech MX Master 3S Mouse',
        price: 99.99,
        description: 'The master series by Logitech, perfected. Features an 8K DPI sensor for tracking on virtually any surface, MagSpeed electromagnetic scrolling, and an ergonomic design shaped for comfort. Works on up to 3 devices.',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80',
        features: ['8K DPI Sensor', 'MagSpeed Scroll', 'USB-C Charging', 'Multi-Device', 'Quiet Clicks'],
        category: 'Peripherals',
        rating: 4.7
    },
    {
        id: 'p11',
        name: 'PlayStation 5 Console',
        price: 499.99,
        description: 'Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback, adaptive triggers, and 3D Audio. A new generation of incredible PlayStation games awaits.',
        image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80',
        features: ['Custom SSD', 'Ray Tracing', '4K 120fps', 'DualSense Controller', '3D Audio'],
        category: 'Gaming',
        rating: 4.8
    },
    {
        id: 'p12',
        name: 'Bose SoundLink Flex Speaker',
        price: 149.00,
        description: 'Deep, clear, and immersive sound from a compact portable Bluetooth speaker. IP67 waterproof and dustproof, built to resist drops and corrosion. 12 hours of playtime wherever adventure takes you.',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
        features: ['IP67 Waterproof', '12h Battery', 'PositionIQ Technology', 'Drop Resistant', 'USB-C Charging'],
        category: 'Audio',
        rating: 4.6
    }
];
