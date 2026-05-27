import { Vehicle } from '../../models/models/vehicle.model';
import { GearItem } from '../services/gear';

export const BASELINE_VEHICLES: Vehicle[] = [
  // --- BIKES (20 Items) IDs: 1001-1020 ---
  {
    id: 1001, name: 'R15 V4', brand: 'Yamaha', price: 1.85, type: 'bike', category: 'Sport', rating: 4.6, cc: '155cc',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop'],
    features: ['LED headlamp', 'Digital console', 'Quickshifter'],
    specs: {
      'Engine': '155cc LC 4-valve',
      'Power': '18.4 PS @ 10,000 rpm',
      'Torque': '14.2 Nm @ 7,500 rpm',
      'Mileage': '45 kmpl',
      'Top Speed': '136 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '1,990 mm',
      'Weight': '142 kg',
      'Fuel Tank': '11 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'The sharpest entry-level supersport.'
  },
  {
    id: 1002, name: 'Duke 390', brand: 'KTM', price: 3.10, type: 'bike', category: 'Naked', rating: 4.8, cc: '373cc',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop'],
    features: ['TFT Display', 'Cornering ABS', 'Supermoto Mode'],
    specs: {
      'Engine': '373.2cc Single',
      'Power': '43.5 PS @ 9,000 rpm',
      'Torque': '37 Nm @ 7,000 rpm',
      'Mileage': '30 kmpl',
      'Top Speed': '167 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,000 mm',
      'Weight': '167 kg',
      'Fuel Tank': '13.4 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'Corner rocket for urban adrenaline.'
  },
  {
    id: 1003, name: 'Pulsar NS200', brand: 'Bajaj', price: 1.45, type: 'bike', category: 'Sport', rating: 4.3, cc: '199cc',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop'],
    features: ['Liquid Cooling', 'Perimeter Frame', 'DTS-i'],
    specs: {
      'Engine': '199.5cc Single',
      'Power': '24.5 PS @ 9,750 rpm',
      'Torque': '18.74 Nm @ 8,000 rpm',
      'Mileage': '35 kmpl',
      'Top Speed': '136 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,012 mm',
      'Weight': '158 kg',
      'Fuel Tank': '12 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'The original power-house naked.'
  },
  {
    id: 1004, name: 'Classic 350', brand: 'Royal Enfield', price: 2.15, type: 'bike', category: 'Cruiser', rating: 4.7, cc: '349cc',
    image: 'https://images.unsplash.com/photo-1504164996022-09080787b6b8?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1504164996022-09080787b6b8?q=80&w=800&auto=format&fit=crop'],
    features: ['Retro styling', 'Chrome accents', 'Relaxed posture'],
    specs: {
      'Engine': '349cc Twin Spark',
      'Power': '20.2 bhp @ 6,100 rpm',
      'Torque': '27 Nm @ 4,000 rpm',
      'Mileage': '37 kmpl',
      'Top Speed': '114 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '5-speed',
      'Length': '2,145 mm',
      'Weight': '195 kg',
      'Fuel Tank': '13 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'A timeless classic for the modern road.'
  },
  {
    id: 1005, name: 'Panigale V4', brand: 'Ducati', price: 27.50, type: 'bike', category: 'Sport', rating: 4.9, cc: '1103cc',
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop'],
    features: ['Winglets', 'Ohlins suspension', 'Ducati Electronics'],
    specs: {
      'Engine': '1103cc Desmosedici V4',
      'Power': '214 PS @ 13,000 rpm',
      'Torque': '124 Nm @ 9,500 rpm',
      'Mileage': '12 kmpl',
      'Top Speed': '299 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,103 mm',
      'Weight': '198 kg',
      'Fuel Tank': '16 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'The pinnacle of Italian performance.'
  },
  {
    id: 1006, name: 'Hayabusa', brand: 'Suzuki', price: 16.90, type: 'bike', category: 'Touring', rating: 4.8, cc: '1340cc',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop'],
    features: ['Aerodynamic body', 'Electronic aids', 'Hyper-tourer'],
    specs: {
      'Engine': '1340cc I-4',
      'Power': '190 PS @ 9,700 rpm',
      'Torque': '150 Nm @ 7,000 rpm',
      'Mileage': '14 kmpl',
      'Top Speed': '299 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,180 mm',
      'Weight': '264 kg',
      'Fuel Tank': '20 L',
      'ABS': 'Motion Track ABS',
      'Warranty': '2 Years'
    },
    description: 'The absolute speed record legend.'
  },
  {
    id: 1007, name: 'Iron 883', brand: 'Harley Davidson', price: 11.99, type: 'bike', category: 'Cruiser', rating: 4.5, cc: '883cc',
    image: 'https://images.unsplash.com/photo-1558981001-1995369a39cd?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1558981001-1995369a39cd?q=80&w=800&auto=format&fit=crop'],
    features: ['Matte finish', 'Drag bars', 'Bobber style'],
    specs: {
      'Engine': '883cc V-Twin Evolution',
      'Power': '51 HP @ 6,000 rpm',
      'Torque': '75 Nm @ 4,000 rpm',
      'Mileage': '18 kmpl',
      'Top Speed': '165 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '5-speed',
      'Length': '2,200 mm',
      'Weight': '256 kg',
      'Fuel Tank': '12.5 L',
      'ABS': 'Standard ABS',
      'Warranty': '2 Years'
    },
    description: 'Aggressive, blacked-out urban street machine.'
  },
  {
    id: 1008, name: 'S1000RR', brand: 'BMW', price: 20.50, type: 'bike', category: 'Sport', rating: 4.9, cc: '999cc',
    image: 'https://images.unsplash.com/photo-1580310614729-ccd69652491d?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1580310614729-ccd69652491d?q=80&w=800&auto=format&fit=crop'],
    features: ['ShiftCam', 'Traction Control', 'M Package optional'],
    specs: {
      'Engine': '999cc I-4 ShiftCam',
      'Power': '205 HP @ 13,500 rpm',
      'Torque': '113 Nm @ 11,000 rpm',
      'Mileage': '13 kmpl',
      'Top Speed': '299 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,073 mm',
      'Weight': '197 kg',
      'Fuel Tank': '16.5 L',
      'ABS': 'BMW Race ABS',
      'Warranty': '2 Years'
    },
    description: 'Precision engineering meet race track speed.'
  },
  {
    id: 1009, name: 'Ninja 400', brand: 'Kawasaki', price: 5.24, type: 'bike', category: 'Sport', rating: 4.6, cc: '399cc',
    image: 'https://images.unsplash.com/photo-1525160354320-d8e92641c563?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1525160354320-d8e92641c563?q=80&w=800&auto=format&fit=crop'],
    features: ['Parallel Twin', 'Ergonomic seat', 'Slipper clutch'],
    specs: {
      'Engine': '399cc Parallel Twin',
      'Power': '45 PS @ 10,000 rpm',
      'Torque': '38 Nm @ 8,000 rpm',
      'Mileage': '26 kmpl',
      'Top Speed': '180 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '1,990 mm',
      'Weight': '168 kg',
      'Fuel Tank': '14 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'The balanced beast for street and track.'
  },
  {
    id: 1010, name: 'Street Triple', brand: 'Triumph', price: 11.30, type: 'bike', category: 'Naked', rating: 4.8, cc: '765cc',
    image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=800&auto=format&fit=crop'],
    features: ['Triple Engine', 'GoPro integration', 'Brembo brakes'],
    specs: {
      'Engine': '765cc Inline Triple',
      'Power': '123 PS @ 11,750 rpm',
      'Torque': '79 Nm @ 9,350 rpm',
      'Mileage': '18 kmpl',
      'Top Speed': '215 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,050 mm',
      'Weight': '166 kg',
      'Fuel Tank': '17.4 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'The definitive street fighter.'
  },
  {
    id: 1011, name: 'Z900', brand: 'Kawasaki', price: 9.20, type: 'bike', category: 'Naked', rating: 4.7, cc: '948cc',
    image: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1622185135505-2d795003994a?q=80&w=800&auto=format&fit=crop'],
    features: ['Power modes', 'Traction Control', 'Sugomi styling'],
    specs: {
      'Engine': '948cc I-4',
      'Power': '125 PS @ 9,500 rpm',
      'Torque': '98.6 Nm @ 7,700 rpm',
      'Mileage': '15 kmpl',
      'Top Speed': '220 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,055 mm',
      'Weight': '212 kg',
      'Fuel Tank': '17 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'Pure power and aggressive styling.'
  },
  {
    id: 1012, name: 'RC 390', brand: 'KTM', price: 3.18, type: 'bike', category: 'Sport', rating: 4.7, cc: '373cc',
    image: 'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1547549082-6bc09f2049ae?q=80&w=800&auto=format&fit=crop'],
    features: ['Adjustable clip-ons', 'Traction core', 'TFT cluster'],
    specs: {
      'Engine': '373.2cc Single',
      'Power': '43.5 PS @ 9,000 rpm',
      'Torque': '37 Nm @ 7,000 rpm',
      'Mileage': '28 kmpl',
      'Top Speed': '179 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,010 mm',
      'Weight': '172 kg',
      'Fuel Tank': '13.7 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'Ready to race on any circuit.'
  },
  {
    id: 1013, name: 'Interceptor 650', brand: 'Royal Enfield', price: 3.10, type: 'bike', category: 'Cruiser', rating: 4.6, cc: '648cc',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=800&auto=format&fit=crop'],
    features: ['Authentic café racer', 'Parallel twin', 'Slipper clutch'],
    specs: {
      'Engine': '648cc Parallel Twin',
      'Power': '47 PS @ 7,150 rpm',
      'Torque': '52 Nm @ 5,250 rpm',
      'Mileage': '28 kmpl',
      'Top Speed': '168 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,122 mm',
      'Weight': '202 kg',
      'Fuel Tank': '13.7 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'The golden age of motorcycling.'
  },
  {
    id: 1014, name: 'MT-09', brand: 'Yamaha', price: 10.50, type: 'bike', category: 'Naked', rating: 4.8, cc: '890cc',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=800&auto=format&fit=crop'],
    features: ['CP3 Engine', '6-axis IMU', 'QS system'],
    specs: {
      'Engine': '890cc CP3 Triple',
      'Power': '119 PS @ 10,000 rpm',
      'Torque': '93 Nm @ 7,000 rpm',
      'Mileage': '16 kmpl',
      'Top Speed': '208 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,090 mm',
      'Weight': '189 kg',
      'Fuel Tank': '14 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'The dark side of Japan.'
  },
  {
    id: 1015, name: 'Scrambler 800', brand: 'Ducati', price: 10.39, type: 'bike', category: 'Cruiser', rating: 4.7, cc: '803cc',
    image: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?q=80&w=800&auto=format&fit=crop'],
    features: ['Interchangeable tank', 'LED DRL', 'Cornering ABS'],
    specs: {
      'Engine': '803cc L-Twin',
      'Power': '73 HP @ 8,250 rpm',
      'Torque': '65 Nm @ 5,750 rpm',
      'Mileage': '17 kmpl',
      'Top Speed': '186 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,100 mm',
      'Weight': '185 kg',
      'Fuel Tank': '13.5 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'Land of Joy.'
  },
  {
    id: 1016, name: 'Apache RR310', brand: 'TVS', price: 2.72, type: 'bike', category: 'Sport', rating: 4.6, cc: '312cc',
    image: 'https://images.unsplash.com/photo-1577894233927-25041d3ccd13?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1577894233927-25041d3ccd13?q=80&w=800&auto=format&fit=crop'],
    features: ['BTO customization', 'Race Tuned slipper clutch', 'GTT Tech'],
    specs: {
      'Engine': '312.2cc Single',
      'Power': '34 PS @ 9,700 rpm',
      'Torque': '27.3 Nm @ 7,700 rpm',
      'Mileage': '30 kmpl',
      'Top Speed': '160 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,000 mm',
      'Weight': '174 kg',
      'Fuel Tank': '11 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'Pure race craft.'
  },
  {
    id: 1017, name: 'Africa Twin', brand: 'Honda', price: 16.01, type: 'bike', category: 'Adventure', rating: 4.9, cc: '1084cc',
    image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=800&auto=format&fit=crop'],
    features: ['Apple CarPlay', 'Cruise control', 'Off-road mode'],
    specs: {
      'Engine': '1084cc Parallel Twin',
      'Power': '101 HP @ 7,500 rpm',
      'Torque': '105 Nm @ 6,000 rpm',
      'Mileage': '20 kmpl',
      'Top Speed': '209 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': 'DCT 6-speed',
      'Length': '2,310 mm',
      'Weight': '239 kg',
      'Fuel Tank': '24.2 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'True Adventure.'
  },
  {
    id: 1018, name: 'Monster', brand: 'Ducati', price: 12.95, type: 'bike', category: 'Naked', rating: 4.8, cc: '937cc',
    image: 'https://images.unsplash.com/photo-1541233349642-6e425fe6190e?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1541233349642-6e425fe6190e?q=80&w=800&auto=format&fit=crop'],
    features: ['Launch control', 'Wheelie control', 'TFT Display'],
    specs: {
      'Engine': '937cc Testastretta L-Twin',
      'Power': '111 HP @ 9,250 rpm',
      'Torque': '93 Nm @ 6,500 rpm',
      'Mileage': '15 kmpl',
      'Top Speed': '224 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,090 mm',
      'Weight': '188 kg',
      'Fuel Tank': '14.5 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'Just Fun.'
  },
  {
    id: 1019, name: 'CBR1000RR-R', brand: 'Honda', price: 23.63, type: 'bike', category: 'Sport', rating: 4.9, cc: '999cc',
    image: 'https://images.unsplash.com/photo-1518987048-93e29699e79a?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1518987048-93e29699e79a?q=80&w=800&auto=format&fit=crop'],
    features: ['Smart Key', 'Electronic suspension', 'Akrapovic exhaust'],
    specs: {
      'Engine': '999.9cc I-4 Fireblade',
      'Power': '215 HP @ 14,500 rpm',
      'Torque': '113 Nm @ 12,500 rpm',
      'Mileage': '12 kmpl',
      'Top Speed': '299 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,049 mm',
      'Weight': '201 kg',
      'Fuel Tank': '16.1 L',
      'ABS': 'Race ABS',
      'Warranty': '2 Years'
    },
    description: 'Built to win.'
  },
  {
    id: 1020, name: 'Tiger 900', brand: 'Triumph', price: 13.95, type: 'bike', category: 'Adventure', rating: 4.8, cc: '888cc',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop'],
    features: ['Showa suspension', 'Handguards', 'Heated grips'],
    specs: {
      'Engine': '888cc Inline Triple',
      'Power': '94 HP @ 8,750 rpm',
      'Torque': '87 Nm @ 7,250 rpm',
      'Mileage': '18 kmpl',
      'Top Speed': '196 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '6-speed',
      'Length': '2,230 mm',
      'Weight': '192 kg',
      'Fuel Tank': '20 L',
      'ABS': 'Cornering ABS',
      'Warranty': '2 Years'
    },
    description: 'Epic adventure, every day.'
  },

  // --- CARS (20 Items) IDs: 1101-1120 ---
  {
    id: 1101, name: 'M3 Competition', brand: 'BMW', price: 130.20, type: 'car', category: 'Luxury', rating: 4.9, cc: '2993cc',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c16f4d68?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1617531653332-bd46c16f4d68?q=80&w=800&auto=format&fit=crop'],
    features: ['Drift Analyzer', 'Carbon seats', 'HUD'],
    specs: {
      'Engine': '3.0L Twin-Turbo I-6',
      'Power': '510 HP @ 6,250 rpm',
      'Torque': '650 Nm @ 2,750 rpm',
      'Mileage': '9 kmpl',
      'Top Speed': '290 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '8-speed AT',
      'Length': '4,794 mm',
      'Weight': '1,730 kg',
      'Fuel Tank': '59 L',
      'ABS': 'M ABS',
      'Warranty': '2 Years'
    },
    description: 'Ultimate Driving Machine.'
  },
  {
    id: 1102, name: 'RS e-tron GT', brand: 'Audi', price: 194.50, type: 'car', category: 'Luxury', rating: 4.9, cc: 'EV',
    image: 'https://images.unsplash.com/photo-1677069290527-4e2f3d861524?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1677069290527-4e2f3d861524?q=80&w=800&auto=format&fit=crop'],
    features: ['Quattro', 'Virtual cockpit', 'Massaging seats'],
    specs: {
      'Engine': 'Dual Electric Motor',
      'Power': '646 HP (boost mode)',
      'Torque': '830 Nm (instant)',
      'Range': '481 km',
      'Top Speed': '250 km/h',
      'Fuel Type': 'Electric',
      'Transmission': '2-speed AT',
      'Length': '4,989 mm',
      'Weight': '2,347 kg',
      'Battery': '93 kWh',
      'ABS': 'EV ABS',
      'Warranty': '3 Years'
    },
    description: 'The future of electric grand touring.'
  },
  {
    id: 1103, name: 'Fortuner', brand: 'Toyota', price: 43.66, type: 'car', category: 'SUV', rating: 4.7, cc: '2755cc',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop'],
    features: ['4x4 High/Low', 'Cool box', 'A-TRC'],
    specs: {
      'Engine': '2.8L Diesel 4-cyl',
      'Power': '201 bhp @ 3,400 rpm',
      'Torque': '500 Nm @ 1,600 rpm',
      'Mileage': '14.84 kmpl',
      'Top Speed': '175 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '6-speed AT',
      'Length': '4,795 mm',
      'Weight': '2,155 kg',
      'Fuel Tank': '80 L',
      'ABS': 'Dual Channel',
      'Warranty': '3 Years'
    },
    description: 'The King of segments.'
  },
  {
    id: 1104, name: 'XUV700', brand: 'Mahindra', price: 14.03, type: 'car', category: 'SUV', rating: 4.7, cc: '2184cc',
    image: 'https://images.unsplash.com/photo-1622050956578-94fd044a7892?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1622050956578-94fd044a7892?q=80&w=800&auto=format&fit=crop'],
    features: ['ADAS', 'Panoramic Sunroof', 'Dual HD screen'],
    specs: {
      'Engine': '2.2L mHawk Diesel',
      'Power': '185 PS @ 3,500 rpm',
      'Torque': '420 Nm @ 1,750 rpm',
      'Mileage': '16.2 kmpl',
      'Top Speed': '185 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '6-speed AT',
      'Length': '4,695 mm',
      'Weight': '1,970 kg',
      'Fuel Tank': '60 L',
      'ABS': 'Dual Channel ABS',
      'Warranty': '3 Years'
    },
    description: 'Everything else is secondary.'
  },
  {
    id: 1105, name: 'Nexon EV', brand: 'Tata', price: 14.74, type: 'car', category: 'SUV', rating: 4.5, cc: 'EV',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop'],
    features: ['Zip/Sport modes', 'Ziptron tech', 'Regen modes'],
    specs: {
      'Engine': 'Permanent Magnet Motor',
      'Power': '143 PS (peak)',
      'Torque': '215 Nm (instant)',
      'Range': '465 km',
      'Top Speed': '150 km/h',
      'Fuel Type': 'Electric',
      'Transmission': 'Single-speed AT',
      'Length': '3,993 mm',
      'Weight': '1,565 kg',
      'Battery': '40.5 kWh',
      'ABS': 'Dual Channel ABS',
      'Warranty': '3 Years'
    },
    description: 'Go EV.'
  },
  {
    id: 1106, name: 'Thar', brand: 'Mahindra', price: 11.25, type: 'car', category: 'SUV', rating: 4.6, cc: '2184cc',
    image: 'https://images.unsplash.com/photo-1627454500861-89f0a0cb7555?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1627454500861-89f0a0cb7555?q=80&w=800&auto=format&fit=crop'],
    features: ['Removable top', 'Washable floor', 'Mechanical locking diff'],
    specs: {
      'Engine': '2.2L mHawk Diesel',
      'Power': '130 bhp @ 3,750 rpm',
      'Torque': '300 Nm @ 1,600 rpm',
      'Mileage': '15.2 kmpl',
      'Top Speed': '155 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '6-speed MT/AT',
      'Length': '3,985 mm',
      'Weight': '1,780 kg',
      'Fuel Tank': '57 L',
      'ABS': 'Standard ABS',
      'Warranty': '3 Years'
    },
    description: 'Explore the impossible.'
  },
  {
    id: 1107, name: 'Swift', brand: 'Maruti Suzuki', price: 6.80, type: 'car', category: 'Hatchback', rating: 4.3, cc: '1197cc',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800&auto=format&fit=crop'],
    features: ['Cruise Control', 'SmartPlay', 'ISOFIX'],
    specs: {
      'Engine': '1.2L DualJet Petrol',
      'Power': '88 bhp @ 6,000 rpm',
      'Torque': '113 Nm @ 4,400 rpm',
      'Mileage': '23.76 kmpl',
      'Top Speed': '165 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '5-speed MT/AT',
      'Length': '3,845 mm',
      'Weight': '895 kg',
      'Fuel Tank': '37 L',
      'ABS': 'Dual Channel',
      'Warranty': '2 Years'
    },
    description: 'Specially for the thrill.'
  },
  {
    id: 1108, name: 'City', brand: 'Honda', price: 11.82, type: 'car', category: 'Sedan', rating: 4.6, cc: '1498cc',
    image: 'https://images.unsplash.com/photo-1555626906-fcf10d6851b4?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1555626906-fcf10d6851b4?q=80&w=800&auto=format&fit=crop'],
    features: ['Honda Sensing', 'LaneWatch', 'Alexa integration'],
    specs: {
      'Engine': '1.5L i-VTEC Petrol',
      'Power': '119 bhp @ 6,600 rpm',
      'Torque': '145 Nm @ 4,300 rpm',
      'Mileage': '17.8 kmpl',
      'Top Speed': '180 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': 'CVT / 6-speed MT',
      'Length': '4,553 mm',
      'Weight': '1,210 kg',
      'Fuel Tank': '40 L',
      'ABS': 'Dual Channel',
      'Warranty': '3 Years'
    },
    description: 'The supreme Sedan.'
  },
  {
    id: 1109, name: 'Seltos', brand: 'Kia', price: 10.90, type: 'car', category: 'SUV', rating: 4.6, cc: '1482cc',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop'],
    features: ['Air purifier', 'Bose sound', 'Ventilated seats'],
    specs: {
      'Engine': '1.5L Turbo GDi',
      'Power': '160 PS @ 5,500 rpm',
      'Torque': '253 Nm @ 1,500 rpm',
      'Mileage': '16.5 kmpl',
      'Top Speed': '190 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '7-speed DCT',
      'Length': '4,365 mm',
      'Weight': '1,500 kg',
      'Fuel Tank': '50 L',
      'ABS': 'Dual Channel',
      'Warranty': '3 Years'
    },
    description: 'The Badass SUV.'
  },
  {
    id: 1110, name: 'Virtus', brand: 'Volkswagen', price: 11.56, type: 'car', category: 'Sedan', rating: 4.6, cc: '1498cc',
    image: 'https://images.unsplash.com/photo-1627552245543-5b803f501cc4?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1627552245543-5b803f501cc4?q=80&w=800&auto=format&fit=crop'],
    features: ['GT Badge', 'Active Cylinder Tech', 'Auto Dimming IRVM'],
    specs: {
      'Engine': '1.5L TSI EVO Petrol',
      'Power': '150 PS @ 5,000 rpm',
      'Torque': '250 Nm @ 1,750 rpm',
      'Mileage': '17.71 kmpl',
      'Top Speed': '195 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '7-speed DSG',
      'Length': '4,561 mm',
      'Weight': '1,345 kg',
      'Fuel Tank': '55 L',
      'ABS': 'Dual Channel',
      'Warranty': '4 Years'
    },
    description: 'Hello Go-osebumps.'
  },
  {
    id: 1111, name: 'Scorpio-N', brand: 'Mahindra', price: 13.85, type: 'car', category: 'SUV', rating: 4.6, cc: '2184cc',
    image: 'https://images.unsplash.com/photo-1606611013016-9606b9a28c79?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1606611013016-9606b9a28c79?q=80&w=800&auto=format&fit=crop'],
    features: ['4XPLOR', 'Penta-link suspension', 'Freq Selective Damping'],
    specs: {
      'Engine': '2.2L mHawk Diesel',
      'Power': '172 PS @ 3,500 rpm',
      'Torque': '380 Nm @ 1,750 rpm',
      'Mileage': '15.81 kmpl',
      'Top Speed': '180 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '6-speed AT/MT',
      'Length': '4,662 mm',
      'Weight': '1,981 kg',
      'Fuel Tank': '60 L',
      'ABS': '4WD ABS',
      'Warranty': '3 Years'
    },
    description: 'The Big Daddy of SUVs.'
  },
  {
    id: 1112, name: 'Verna', brand: 'Hyundai', price: 11.00, type: 'car', category: 'Sedan', rating: 4.7, cc: '1482cc',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop'],
    features: ['Heated seats', 'Dual screen', 'BOSE Audio'],
    specs: {
      'Engine': '1.5L Turbo GDi',
      'Power': '160 PS @ 5,500 rpm',
      'Torque': '253 Nm @ 1,500 rpm',
      'Mileage': '17 kmpl',
      'Top Speed': '210 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '7-speed DCT',
      'Length': '4,535 mm',
      'Weight': '1,425 kg',
      'Fuel Tank': '45 L',
      'ABS': '5-star GNCAP',
      'Warranty': '3 Years'
    },
    description: 'Futuristic. Ferocious.'
  },
  {
    id: 1113, name: 'Compass', brand: 'Jeep', price: 20.49, type: 'car', category: 'SUV', rating: 4.5, cc: '1956cc',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop'],
    features: ['Selec-Terrain', 'Panoramic Roof', 'Power Liftgate'],
    specs: {
      'Engine': '2.0L MultiJet Diesel',
      'Power': '170 HP @ 3,750 rpm',
      'Torque': '350 Nm @ 1,750 rpm',
      'Mileage': '17.1 kmpl',
      'Top Speed': '190 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '9-speed AT',
      'Length': '4,395 mm',
      'Weight': '1,674 kg',
      'Fuel Tank': '60 L',
      'ABS': 'AWD ABS',
      'Warranty': '3 Years'
    },
    description: 'Go anywhere. Do anything.'
  },
  {
    id: 1114, name: 'C-Class', brand: 'Mercedes-Benz', price: 61.85, type: 'car', category: 'Luxury', rating: 4.8, cc: '1993cc',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800&auto=format&fit=crop'],
    features: ['MBUX', 'Ambient lighting', 'Burmester Sound'],
    specs: {
      'Engine': '2.0L OM654 Diesel',
      'Power': '200 HP @ 3,800 rpm',
      'Torque': '440 Nm @ 1,600 rpm',
      'Mileage': '15 kmpl',
      'Top Speed': '240 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '9-speed AT',
      'Length': '4,751 mm',
      'Weight': '1,805 kg',
      'Fuel Tank': '66 L',
      'ABS': 'Multi-disc ABS',
      'Warranty': '4 Years'
    },
    description: 'The baby S-Class.'
  },
  {
    id: 1115, name: 'Slavia', brand: 'Skoda', price: 11.63, type: 'car', category: 'Sedan', rating: 4.6, cc: '1498cc',
    image: 'https://images.unsplash.com/photo-1546768292-fb12f6c92568?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1546768292-fb12f6c92568?q=80&w=800&auto=format&fit=crop'],
    features: ['Ventilated seats', 'Subwoofer', 'Auto headlamps'],
    specs: {
      'Engine': '1.5L TSI EVO',
      'Power': '150 PS @ 5,000 rpm',
      'Torque': '250 Nm @ 1,750 rpm',
      'Mileage': '18.1 kmpl',
      'Top Speed': '200 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '7-speed DSG',
      'Length': '4,541 mm',
      'Weight': '1,340 kg',
      'Fuel Tank': '55 L',
      'ABS': 'ESC + ABS',
      'Warranty': '4 Years'
    },
    description: 'The New Sovereign.'
  },
  {
    id: 1116, name: 'E-Class', brand: 'Mercedes-Benz', price: 76.05, type: 'car', category: 'Luxury', rating: 4.9, cc: '1950cc',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop'],
    features: ['Rear reclining seats', 'Chauffeur package', 'Soft close doors'],
    specs: {
      'Engine': '2.0L OM654 Diesel',
      'Power': '194 HP @ 3,800 rpm',
      'Torque': '400 Nm @ 1,600 rpm',
      'Mileage': '14 kmpl',
      'Top Speed': '250 km/h',
      'Fuel Type': 'Diesel',
      'Transmission': '9-speed AT',
      'Length': '4,947 mm',
      'Weight': '2,020 kg',
      'Fuel Tank': '66 L',
      'ABS': 'Multi-disc ABS',
      'Warranty': '4 Years'
    },
    description: 'Master of the road.'
  },
  {
    id: 1117, name: 'Velar', brand: 'Land Rover', price: 94.30, type: 'car', category: 'Luxury', rating: 4.9, cc: '1998cc',
    image: 'https://images.unsplash.com/photo-1514362369922-8a1f3f4ede01?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1514362369922-8a1f3f4ede01?q=80&w=800&auto=format&fit=crop'],
    features: ['Pivi Pro', 'Flush handles', 'Air suspension'],
    specs: {
      'Engine': '2.0L Ingenium Petrol',
      'Power': '247 HP @ 5,500 rpm',
      'Torque': '365 Nm @ 1,300 rpm',
      'Mileage': '11 kmpl',
      'Top Speed': '253 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '8-speed AT',
      'Length': '4,803 mm',
      'Weight': '2,062 kg',
      'Fuel Tank': '75 L',
      'ABS': 'AWD ABS',
      'Warranty': '5 Years'
    },
    description: 'Reductive design. Compelling presence.'
  },
  {
    id: 1118, name: 'Defender', brand: 'Land Rover', price: 97.00, type: 'car', category: 'SUV', rating: 5.0, cc: '2995cc',
    image: 'https://images.unsplash.com/photo-1594502184342-2e12f8947962?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1594502184342-2e12f8947962?q=80&w=800&auto=format&fit=crop'],
    features: ['P400 Engine', 'ClearSight Ground View', 'Wade mode'],
    specs: {
      'Engine': '3.0L Ingenium Petrol',
      'Power': '400 HP @ 5,500 rpm',
      'Torque': '550 Nm @ 2,000 rpm',
      'Mileage': '9 kmpl',
      'Top Speed': '209 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '8-speed AT',
      'Length': '4,753 mm',
      'Weight': '2,238 kg',
      'Fuel Tank': '90 L',
      'ABS': 'Terrain ABS',
      'Warranty': '5 Years'
    },
    description: 'Capable of great things.'
  },
  {
    id: 1119, name: '911 GT3', brand: 'Porsche', price: 271.0, type: 'car', category: 'Luxury', rating: 5.0, cc: '3996cc',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop'],
    features: ['Swan-neck wing', 'Chrono package', 'Rear-axle steering'],
    specs: {
      'Engine': '4.0L Flat-6 NA',
      'Power': '510 HP @ 8,400 rpm',
      'Torque': '470 Nm @ 6,100 rpm',
      'Mileage': '8 kmpl',
      'Top Speed': '318 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '7-speed PDK',
      'Length': '4,565 mm',
      'Weight': '1,435 kg',
      'Fuel Tank': '64 L',
      'ABS': 'PCCB + ABS',
      'Warranty': '3 Years'
    },
    description: 'Engineered for the track.'
  },
  {
    id: 1120, name: 'Urus', brand: 'Lamborghini', price: 422.0, type: 'car', category: 'SUV', rating: 4.9, cc: '3996cc',
    image: 'https://images.unsplash.com/photo-1522255272218-7ac5249be344?q=80&w=800&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1522255272218-7ac5249be344?q=80&w=800&auto=format&fit=crop'],
    features: ['ANIMA Selector', 'Tamburo Control', 'Carbon Ceramic Brakes'],
    specs: {
      'Engine': '4.0L V8 Twin-Turbo',
      'Power': '650 HP @ 6,000 rpm',
      'Torque': '850 Nm @ 2,250 rpm',
      'Mileage': '7 kmpl',
      'Top Speed': '305 km/h',
      'Fuel Type': 'Petrol',
      'Transmission': '8-speed AT',
      'Length': '5,112 mm',
      'Weight': '2,197 kg',
      'Fuel Tank': '85 L',
      'ABS': 'SUA + ABS',
      'Warranty': '3 Years'
    },
    description: 'The world\'s first Super SUV.'
  }
];

export const BASELINE_GEAR: GearItem[] = [
  // --- GEAR (30 Items) IDs: 2001-2030 ---
  {
    id: 2001, name: 'K6 Helmet', brand: 'AGV', price: 25000, originalPrice: 27500, category: 'Helmet', type: 'Full Face', rating: 4.8,
    stockQuantity: 15, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Carbon-Aramid shell', '5 density EPS', 'Extreme ventilation'],
    specifications: { 'Shell': 'Carbon Fiber', 'Weight': '1.25 kg', 'Cert': 'ECE 22.05', 'Type': 'Full Face' },
    description: 'World\'s lightest road helmet.',
    compatibility: 'Universal', dateAdded: '2024-01-01'
  },
  {
    id: 2002, name: 'GT-Air II', brand: 'Shoei', price: 42000, originalPrice: 45000, category: 'Helmet', type: 'Full Face', rating: 4.9,
    stockQuantity: 10, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Internal Sun Visor', 'Intercom Ready', 'Aero spoiler'],
    specifications: { 'Shell': 'AIM Multi-composite', 'Weight': '1.5 kg', 'Warranty': '5 Years', 'Type': 'Full Face' },
    description: 'Premium touring helmet comfort.',
    compatibility: 'Universal', dateAdded: '2024-01-02'
  },
  {
    id: 2003, name: 'Missile V2 Suit', brand: 'Alpinestars', price: 85000, originalPrice: 95000, category: 'Suit', type: 'Racing', rating: 4.8,
    stockQuantity: 5, inStock: true,
    image: '/assets/images/gear/suit.png',
    features: ['Tech-Air Ready', 'DFS armor', 'Bovine Leather'],
    specifications: { 'Material': '1.3mm Cowhide', 'Safety': 'AAA Rated', 'Type': 'One-piece Racing' },
    description: 'MotoGP grade racing suit.',
    compatibility: 'Universal', dateAdded: '2024-01-03'
  },
  {
    id: 2004, name: 'Racing 4 Jacket', brand: 'Dainese', price: 42500, originalPrice: 48000, category: 'Jacket', type: 'Racing', rating: 4.7,
    stockQuantity: 12, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['Tutu Cowhide', 'Aluminum Shoulders', 'Microelastic'],
    specifications: { 'Lining': 'Nanofeel', 'Vents': 'Side & Chest', 'Type': 'Racing Jacket' },
    description: 'Classic leather jacket.',
    compatibility: 'Universal', dateAdded: '2024-01-04'
  },
  {
    id: 2005, name: 'SMX-6 V2 Boots', brand: 'Alpinestars', price: 21000, originalPrice: 24000, category: 'Boots', type: 'Racing', rating: 4.6,
    stockQuantity: 20, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['TPU ankle brace', 'Shin guard', 'Flex panels'],
    specifications: { 'Upper': 'Microfiber', 'Outsole': 'Rubber Compound', 'Type': 'Racing Boot' },
    description: 'Track and street performance.',
    compatibility: 'Universal', dateAdded: '2024-01-05'
  },
  {
    id: 2006, name: 'GP Pro R3 Gloves', brand: 'Alpinestars', price: 22000, originalPrice: 25000, category: 'Gloves', type: 'Racing', rating: 4.9,
    stockQuantity: 30, inStock: true,
    image: '/assets/images/gear/gloves.png',
    features: ['DFS Knuckle', 'Finger bridge', 'Palm slider'],
    specifications: { 'Material': 'Kangaroo/Cowhide', 'Lining': 'Aramidic', 'Type': 'Racing Glove' },
    description: 'Race-proven protection.',
    compatibility: 'Universal', dateAdded: '2024-01-06'
  },
  {
    id: 2007, name: 'Exo-R1 Air', brand: 'Scorpion', price: 32000, originalPrice: 38000, category: 'Helmet', type: 'Racing', rating: 4.7,
    stockQuantity: 8, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Airfit Inflation', 'Ultra TCT shell', 'Pinlock included'],
    specifications: { 'Shell': 'Thermodynamical Composite', 'Weight': '1.38 kg', 'Type': 'Racing Helmet' },
    description: 'Champion choice for track.',
    compatibility: 'Universal', dateAdded: '2024-01-07'
  },
  {
    id: 2008, name: 'Krios Pro', brand: 'Klim', price: 65000, originalPrice: 65000, category: 'Helmet', type: 'Adventure', rating: 4.9,
    stockQuantity: 15, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Karbon Fiber', 'Koroyd tech', 'Transitions Visor'],
    specifications: { 'Material': 'Hand-laid Carbon', 'Weight': '1.3 kg', 'Type': 'Adventure Helmet' },
    description: 'Ultimate ADV tech.',
    compatibility: 'BMW GS Models', dateAdded: '2024-01-08'
  },
  {
    id: 2009, name: 'Tractech Evo 4', brand: 'RST', price: 18500, originalPrice: 21000, category: 'Boots', type: 'Racing', rating: 4.5,
    stockQuantity: 25, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['TPU Heel', 'Zinc Slider', 'Anti-twist sole'],
    specifications: { 'Material': 'Microtech', 'Protection': 'CE Level 2', 'Type': 'Racing Boot' },
    description: 'Durable racing value.',
    compatibility: 'Universal', dateAdded: '2024-01-09'
  },
  {
    id: 2010, name: 'Phantom II', brand: 'Held', price: 21000, originalPrice: 23000, category: 'Gloves', type: 'Racing', rating: 4.9,
    stockQuantity: 14, inStock: true,
    image: '/assets/images/gear/gloves.png',
    features: ['Titanium knuckle', 'Superfabric', 'Kangaroo palm'],
    specifications: { 'Back': 'Supple leather', 'Certification': 'KP2', 'Type': 'Racing Glove' },
    description: 'The world\'s best gloves.',
    compatibility: 'Universal', dateAdded: '2024-01-10'
  },
  {
    id: 2011, name: 'Spartan RS', brand: 'Shark', price: 34500, originalPrice: 39000, category: 'Helmet', type: 'Full Face', rating: 4.6,
    stockQuantity: 10, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['ECE 22.06', 'Carbon skin', 'Sun visor'],
    specifications: { 'Material': 'Multiaxial fiber', 'Weight': '1.53 kg', 'Type': 'Full Face' },
    description: 'Classic Shark safety.',
    compatibility: 'Universal', dateAdded: '2024-01-11'
  },
  {
    id: 2012, name: 'Air-Frame D1', brand: 'Dainese', price: 15800, originalPrice: 18000, category: 'Jacket', type: 'Sport', rating: 4.5,
    stockQuantity: 30, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['QuickDry', 'Boomerang Mesh', 'Windproof liner'],
    specifications: { 'Protection': 'Composite', 'Type': 'Summer Mesh Jacket' },
    description: 'Max airflow for summer.',
    compatibility: 'Universal', dateAdded: '2024-01-12'
  },
  {
    id: 2013, name: 'Celer V2 Gloves', brand: 'Alpinestars', price: 9500, originalPrice: 11000, category: 'Gloves', type: 'Sport', rating: 4.4,
    stockQuantity: 40, inStock: true,
    image: '/assets/images/gear/gloves.png',
    features: ['Goat leather', 'Hard PU knuckle', 'Short cuff'],
    specifications: { 'Length': 'Short', 'Impact': 'Padded fingers', 'Type': 'Sport Glove' },
    description: 'Comfortable street protection.',
    compatibility: 'Universal', dateAdded: '2024-01-13'
  },
  {
    id: 2014, name: 'Bionic ST V2', brand: 'Alpinestars', price: 18000, originalPrice: 20000, category: 'Suit', type: 'Enduro', rating: 4.7,
    stockQuantity: 10, inStock: true,
    image: '/assets/images/gear/suit.png',
    features: ['Grid tech', 'Neck support ready', 'Grid protection'],
    specifications: { 'Weight': '1.8 kg', 'Safety': 'Level 2', 'Type': 'Body Armour' },
    description: 'Complete upper body armor.',
    compatibility: 'Universal', dateAdded: '2024-01-14'
  },
  {
    id: 2015, name: 'Street Burner', brand: 'Alpinestars', price: 15500, originalPrice: 18500, category: 'Boots', type: 'Sport', rating: 4.3,
    stockQuantity: 22, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['Low cut', 'Dual density ankle', 'Buckle closure'],
    specifications: { 'Upper': 'Supple leather', 'Sole': 'High grip', 'Type': 'Street Boot' },
    description: 'Casual look, full protection.',
    compatibility: 'Universal', dateAdded: '2024-01-15'
  },
  {
    id: 2016, name: 'Ghost Helmet', brand: 'Shark', price: 29000, originalPrice: 32000, category: 'Helmet', type: 'Modular', rating: 4.8,
    stockQuantity: 6, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Removable mask', 'Neo-retro look', 'Ultra-thin shell'],
    specifications: { 'Weight': '1.45 kg', 'Type': 'Urban Modular' },
    description: 'Iconic street styling.',
    compatibility: 'Universal', dateAdded: '2024-01-16'
  },
  {
    id: 2017, name: 'R-Line Jacket', brand: 'RST', price: 14500, originalPrice: 16000, category: 'Jacket', type: 'Sport', rating: 4.4,
    stockQuantity: 18, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['MAX Zips', 'Double stitched', 'Mesh lining'],
    specifications: { 'Material': 'MaxTex', 'Protection': 'CE Level 1', 'Type': 'Sport Jacket' },
    description: 'Entry-level street performer.',
    compatibility: 'Universal', dateAdded: '2024-01-17'
  },
  {
    id: 2018, name: 'Supertech R', brand: 'Alpinestars', price: 48000, originalPrice: 55000, category: 'Boots', type: 'Racing', rating: 5.0,
    stockQuantity: 4, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['Internal ankle brace', 'Flex zones', 'Lateral adjustment'],
    specifications: { 'Sole': 'Ultra-thin', 'Safety': 'FIM Level', 'Type': 'MotoGP Boot' },
    description: 'The champion boot.',
    compatibility: 'Universal', dateAdded: '2024-01-18'
  },
  {
    id: 2019, name: 'S-Core Leather', brand: 'BMW', price: 38000, originalPrice: 42000, category: 'Jacket', type: 'Sport', rating: 4.8,
    stockQuantity: 3, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['Nappa Leather', 'Active vent', 'NP3 armor'],
    specifications: { 'Style': 'Heritage', 'Weight': '2.1 kg', 'Type': 'Leather Jacket' },
    description: 'BMW engineering in leather.',
    compatibility: 'BMW Roadster', dateAdded: '2024-01-19'
  },
  {
    id: 2020, name: 'Commander', brand: 'Airoh', price: 31000, originalPrice: 35000, category: 'Helmet', type: 'Adventure', rating: 4.7,
    stockQuantity: 9, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['HPC Shell', 'Extra-wide visor', 'Integrated sun screen'],
    specifications: { 'Weight': '1.4 kg', 'Pinlock': 'Included', 'Type': 'Adventure Helmet' },
    description: 'The explorer choice.',
    compatibility: 'Universal', dateAdded: '2024-01-20'
  },
  {
    id: 2021, name: 'D-Dry X-Tourer', brand: 'Dainese', price: 35000, originalPrice: 39500, category: 'Jacket', type: 'Touring', rating: 4.6,
    stockQuantity: 11, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['Waterproof membrane', 'Thermal liner', 'Large pockets'],
    specifications: { 'Fabric': 'Cordura', 'Protection': 'Level 2', 'Type': 'Touring Jacket' },
    description: 'All-season explorer jacket.',
    compatibility: 'Universal', dateAdded: '2024-01-21'
  },
  {
    id: 2022, name: 'S-MX Plus v2', brand: 'Alpinestars', price: 29500, originalPrice: 34000, category: 'Boots', type: 'Racing', rating: 4.8,
    stockQuantity: 7, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['Multi-link control', 'Shin plate', 'Breathable'],
    specifications: { 'Material': 'Microfiber', 'Weight': '1.95 kg', 'Type': 'Racing Boot' },
    description: 'High-speed performance boots.',
    compatibility: 'Universal', dateAdded: '2024-01-22'
  },
  {
    id: 2023, name: 'S-1 Gloves', brand: 'RST', price: 6500, originalPrice: 7500, category: 'Gloves', type: 'Sport', rating: 4.2,
    stockQuantity: 50, inStock: true,
    image: '/assets/images/gear/gloves.png',
    features: ['Carbon knuckle', 'Padded palm', 'Pre-curved'],
    specifications: { 'Length': 'Medium', 'Material': 'Leather/Amara', 'Type': 'Sport Glove' },
    description: 'Budget friendly protection.',
    compatibility: 'Universal', dateAdded: '2024-01-23'
  },
  {
    id: 2024, name: 'K1 S Helmet', brand: 'AGV', price: 18500, originalPrice: 20000, category: 'Helmet', type: 'Full Face', rating: 4.5,
    stockQuantity: 25, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Integrated spoiler', 'Dry comfort', 'Race derived'],
    specifications: { 'Shell': 'Thermoplastic', 'Weight': '1.5 kg', 'Type': 'Full Face' },
    description: 'Aggressive track look.',
    compatibility: 'Universal', dateAdded: '2024-01-24'
  },
  {
    id: 2025, name: 'Superfast Jacket', brand: 'Alpinestars', price: 42000, originalPrice: 48000, category: 'Jacket', type: 'Racing', rating: 4.7,
    stockQuantity: 8, inStock: true,
    image: '/assets/images/gear/jacket.png',
    features: ['Durable Leather', 'Stretch panels', 'Dynamic fit'],
    specifications: { 'Material': '1.1mm Cowhide', 'Style': 'Aggressive', 'Type': 'Racing Jacket' },
    description: 'Designed for flexibility and speed.',
    compatibility: 'Honda CBR', dateAdded: '2024-01-25'
  },
  {
    id: 2026, name: 'S-Project Suit', brand: 'Dainese', price: 98000, originalPrice: 110000, category: 'Suit', type: 'Racing', rating: 5.0,
    stockQuantity: 2, inStock: true,
    image: '/assets/images/gear/suit.png',
    features: ['D-air ready', 'Mugello fabric', 'Biaxial inserts'],
    specifications: { 'Leather': 'Kangaroo', 'System': 'KGI', 'Type': 'Professional Race Suit' },
    description: 'Professional grade suit.',
    compatibility: 'Universal', dateAdded: '2024-01-26'
  },
  {
    id: 2027, name: 'X-Spirit III', brand: 'Shoei', price: 68000, originalPrice: 72000, category: 'Helmet', type: 'Racing', rating: 5.0,
    stockQuantity: 3, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Vortex Generator', 'Adjustable positions', '6-layer shell'],
    specifications: { 'Material': 'AIM+', 'Visor': 'Flat', 'Type': 'Racing Helmet' },
    description: 'Track-ready performance.',
    compatibility: 'Universal', dateAdded: '2024-01-27'
  },
  {
    id: 2028, name: 'Gravel Boots', brand: 'BMW', price: 24500, originalPrice: 28000, category: 'Boots', type: 'Adventure', rating: 4.8,
    stockQuantity: 5, inStock: true,
    image: '/assets/images/gear/boots.png',
    features: ['Waterproof Gore-Tex', 'Shin protection', 'Quick lacing'],
    specifications: { 'Upper': 'Nappa/Cowhide', 'Certification': 'Level 2', 'Type': 'Adventure Boot' },
    description: 'The standard for adventure.',
    compatibility: 'BMW GS Models', dateAdded: '2024-01-28'
  },
  {
    id: 2029, name: 'Strobe Modular', brand: 'LS2', price: 12500, originalPrice: 15000, category: 'Helmet', type: 'Modular', rating: 4.2,
    stockQuantity: 15, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['90-degree chin bar', 'Sun Visor', 'Emergency release'],
    specifications: { 'Shell': 'HPTT', 'Weight': '1.55 kg', 'Type': 'Modular Helmet' },
    description: 'Versatile urban modular.',
    compatibility: 'Universal', dateAdded: '2024-01-29'
  },
  {
    id: 2030, name: 'Pro-Armor Back', brand: 'Dainese', price: 8500, originalPrice: 10000, category: 'Suit', type: 'Protection', rating: 4.9,
    stockQuantity: 40, inStock: true,
    image: '/assets/images/gear/helmet.png',
    features: ['Fractal structure', 'Extreme vent', 'Nitrile Rubber'],
    specifications: { 'Certification': 'Level 2', 'Thickness': 'Variable', 'Type': 'Back Protector' },
    description: 'Breathable back protection.',
    compatibility: 'Universal', dateAdded: '2024-01-30'
  }
];
