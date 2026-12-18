/* STAYORA — static demo data */
const STAYORA = {
  rooms: [
    {
      slug: 'deluxe',
      categoryId: 'cat-deluxe',
      name: 'Deluxe Room',
      short: 'An elegant room with garden and ocean-facing balconies, designed for quiet comfort and warm light.',
      long: 'Set along the garden wing of the resort, the Deluxe Room balances quiet intimacy with expansive views. Soft linen, natural timber and a private balcony make it an easy base for slow mornings and long stays.',
      price: 7800,
      capacity: '2 Adults · 1 Child',
      beds: '1 King Bed',
      size: '42 m²',
      images: [
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80'
      ],
      amenities: ['Ocean View', 'Private Balcony', 'Air Conditioning', 'Rain Shower', 'Wi-Fi', 'Breakfast Included']
    },
    {
      slug: 'suite',
      categoryId: 'cat-premium',
      name: 'Premium Suite',
      short: 'A generous suite with a separate living area, a deep soaking tub and a private terrace overlooking the sea.',
      long: 'The Premium Suite is the most loved of our rooms. A separate living space, a deep soaking tub beside a bay window, and a terrace wide enough for two — this is where couples celebrate anniversaries and writers come to finish books.',
      price: 14500,
      capacity: '3 Adults · 2 Children',
      beds: '1 King Bed + Sofa Bed',
      size: '78 m²',
      images: [
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80'
      ],
      amenities: ['Panoramic View', 'Private Terrace', 'Living Room', 'Soaking Tub', 'Butler Service', 'Minibar']
    },
    {
      slug: 'villa',
      categoryId: 'cat-premium',
      name: 'Royal Villa',
      short: 'A standalone villa with a plunge pool, an outdoor shower and a private garden — crafted for slow, celebrated stays.',
      long: 'A private residence at the heart of the resort. The Royal Villa offers a plunge pool, an outdoor shower under the sky, a garden of frangipani trees and a dedicated team quietly tending to your stay.',
      price: 28000,
      capacity: '4 Adults · 2 Children',
      beds: '2 King Beds',
      size: '156 m²',
      images: [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1587985064135-0366536eab42?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80'
      ],
      amenities: ['Private Pool', 'Outdoor Shower', 'Private Garden', 'Dining Pavilion', 'Butler Service', 'Airport Transfer']
    }
  ],

  experiences: [
    { title: 'Water Sports', desc: 'Jet-skiing, parasailing and paddle-boarding along the reef edge.', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', duration: '1–2 hours' },
    { title: 'Kayaking', desc: 'Guided sunrise and sunset kayak trails through calm lagoons.', img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80', duration: '90 minutes' },
    { title: 'Snorkelling', desc: 'Discover coral gardens with our in-house dive team.', img: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1200&q=80', duration: '2 hours' },
    { title: 'Sunset Cruises', desc: 'Private catamaran sailings with champagne and canapés.', img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80', duration: '3 hours' },
    { title: 'Island Tours', desc: 'Explore hidden lagoons and quiet local villages with a guide.', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', duration: 'Half day' },
    { title: 'Beach Experiences', desc: 'Private cabanas, bonfires and barefoot dinners by the water.', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80', duration: 'Flexible' }
  ],

  facilities: [
    { title: 'Swimming Pool', desc: 'An infinity pool facing the ocean, and a separate adults-only lap pool.', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80', sub: 'Two pools · Towel service · Poolside bar' },
    { title: 'Spa & Wellness', desc: 'Signature treatments and a yoga pavilion facing the sunrise.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=80', sub: 'Six treatment rooms · Daily yoga · Herbal steam' },
    { title: 'Restaurant & Dining', desc: 'Three venues — local coastal cooking, Italian classics and a private dining pavilion.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80', sub: 'Breakfast · Lunch · Dinner · In-room dining' },
    { title: 'Fitness Centre', desc: 'A 24-hour sea-view studio with modern equipment and trained instructors.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80', sub: 'Open 24 hours · Personal training on request' },
    { title: 'Tropical Gardens', desc: 'Curated flora and quiet walking paths through the resort.', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80', sub: 'Guided nature walks · Butterfly garden' },
    { title: 'Relaxation Areas', desc: 'Sun decks, hammocks and shaded reading lounges scattered across the resort.', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80', sub: 'Adults-only deck · Library lounge' }
  ],

  gallery: [
    { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80', alt: 'Golden sand beach at low tide', cat: 'nature', cls: 'g1' },
    { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80', alt: 'Beach waves at sunset', cat: 'nature', cls: 'g2' },
    { src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80', alt: 'Palm trees along a resort walkway', cat: 'resort', cls: 'g3' },
    { src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80', alt: 'Infinity pool overlooking the ocean', cat: 'pool', cls: 'g4' },
    { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80', alt: 'Luxury resort suite interior', cat: 'rooms', cls: 'g5' },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', alt: 'Resort dining table set for dinner', cat: 'dining', cls: 'g6' },
    { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', alt: 'Guest kayaking through turquoise water', cat: 'experiences', cls: 'g7' }
  ],

  reviews: [
    { name: 'Ananya Rao', meta: 'Stayed in Royal Villa · March 2026', rating: 5, text: 'A truly restorative week. The villa felt like a private home by the sea, and the team anticipated everything before we asked.' },
    { name: 'Rohan Mehta', meta: 'Stayed in Premium Suite · January 2026', rating: 5, text: 'The light, the quiet, the food — everything about STAYORA feels considered. We are already planning our return.' },
    { name: 'Priya Nair', meta: 'Stayed in Deluxe Room · December 2025', rating: 4, text: 'Beautifully designed and wonderfully calm. The sunset cruise was the highlight of our trip — do not miss it.' }
  ]
};
const STORAGE_KEY = 'stayora_admin_demo_v1';
const DEMO_TODAY = '2026-12-18';

const ROOM_IMAGE_URLS = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80'
];

const SEED = {
  categories: [
    { id: 'cat-standard', name: 'Standard', description: 'Comfortable rooms with essential amenities for budget-conscious travellers.', active: true },
    { id: 'cat-superior', name: 'Superior', description: 'Spacious rooms with premium bedding and city views.', active: true },
    { id: 'cat-deluxe', name: 'Deluxe', description: 'Well-appointed rooms with modern interiors and extra comfort.', active: true },
    { id: 'cat-suite', name: 'Executive Suite', description: 'Elegant suites with a separate living area and premium amenities.', active: true },
    { id: 'cat-premium', name: 'Premium Suite', description: 'Our most luxurious suites with panoramic views and butler service.', active: true }
  ],
  rooms: [
    { id: 'rm-001', number: '101', categoryId: 'cat-deluxe', floor: 1, price: 3200, maxAdults: 2, maxChildren: 1, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[0] },
    { id: 'rm-002', number: '102', categoryId: 'cat-deluxe', floor: 1, price: 3200, maxAdults: 2, maxChildren: 1, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[1] },
    { id: 'rm-003', number: '103', categoryId: 'cat-superior', floor: 1, price: 2600, maxAdults: 2, maxChildren: 1, status: 'Maintenance', published: true, imageUrl: ROOM_IMAGE_URLS[2] },
    { id: 'rm-004', number: '201', categoryId: 'cat-suite', floor: 2, price: 5200, maxAdults: 3, maxChildren: 2, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[3] },
    { id: 'rm-005', number: '202', categoryId: 'cat-deluxe', floor: 2, price: 3400, maxAdults: 2, maxChildren: 1, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[4] },
    { id: 'rm-006', number: '203', categoryId: 'cat-standard', floor: 2, price: 1900, maxAdults: 2, maxChildren: 0, status: 'Inactive', published: false, imageUrl: ROOM_IMAGE_URLS[5] },
    { id: 'rm-007', number: '204', categoryId: 'cat-standard', floor: 2, price: 1800, maxAdults: 2, maxChildren: 0, status: 'Inactive', published: false, imageUrl: ROOM_IMAGE_URLS[6] },
    { id: 'rm-008', number: '301', categoryId: 'cat-superior', floor: 3, price: 2800, maxAdults: 2, maxChildren: 1, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[0] },
    { id: 'rm-009', number: '302', categoryId: 'cat-deluxe', floor: 3, price: 3500, maxAdults: 2, maxChildren: 1, status: 'Maintenance', published: true, imageUrl: ROOM_IMAGE_URLS[1] },
    { id: 'rm-010', number: '303', categoryId: 'cat-standard', floor: 3, price: 2100, maxAdults: 2, maxChildren: 0, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[2] },
    { id: 'rm-011', number: '401', categoryId: 'cat-suite', floor: 4, price: 5600, maxAdults: 3, maxChildren: 2, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[3] },
    { id: 'rm-012', number: '402', categoryId: 'cat-premium', floor: 4, price: 6800, maxAdults: 4, maxChildren: 2, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[4] },
    { id: 'rm-013', number: '501', categoryId: 'cat-standard', floor: 5, price: 2200, maxAdults: 2, maxChildren: 0, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[5] },
    { id: 'rm-014', number: '502', categoryId: 'cat-superior', floor: 5, price: 2900, maxAdults: 2, maxChildren: 1, status: 'Available', published: true, imageUrl: ROOM_IMAGE_URLS[6] }
  ],
  bookings: [
    { id: 'bk-081', reference: 'BK-2026-081', guestName: 'Aarav Shah', guestPhone: '+91 98765 43210', guestEmail: 'aarav.shah@email.com', categoryId: 'cat-deluxe', checkIn: '2026-12-20', checkOut: '2026-12-23', adults: 2, children: 1, amount: 9600, status: 'Pending', assignedRoomId: null, rejectionNote: '', createdAt: '2026-12-18' },
    { id: 'bk-080', reference: 'BK-2026-080', guestName: 'Mira Patel', guestPhone: '+91 98250 12345', guestEmail: 'mira.patel@email.com', categoryId: 'cat-suite', checkIn: '2026-12-19', checkOut: '2026-12-21', adults: 2, children: 0, amount: 10400, status: 'Confirmed', assignedRoomId: 'rm-004', rejectionNote: '', createdAt: '2026-12-16' },
    { id: 'bk-079', reference: 'BK-2026-079', guestName: 'Dev Mehta', guestPhone: '+91 98980 76543', guestEmail: 'dev.mehta@email.com', categoryId: 'cat-standard', checkIn: '2026-12-22', checkOut: '2026-12-24', adults: 1, children: 0, amount: 3800, status: 'Pending', assignedRoomId: null, rejectionNote: '', createdAt: '2026-12-15' },
    { id: 'bk-078', reference: 'BK-2026-078', guestName: 'Riya Desai', guestPhone: '+91 99090 11223', guestEmail: 'riya.desai@email.com', categoryId: 'cat-deluxe', checkIn: '2026-12-17', checkOut: '2026-12-20', adults: 2, children: 0, amount: 9600, status: 'Confirmed', assignedRoomId: 'rm-002', rejectionNote: '', createdAt: '2026-12-13' },
    { id: 'bk-077', reference: 'BK-2026-077', guestName: 'Kabir Joshi', guestPhone: '+91 98790 11122', guestEmail: 'kabir.joshi@email.com', categoryId: 'cat-superior', checkIn: '2026-12-25', checkOut: '2026-12-28', adults: 2, children: 1, amount: 8400, status: 'Pending', assignedRoomId: null, rejectionNote: '', createdAt: '2026-12-12' },
    { id: 'bk-076', reference: 'BK-2026-076', guestName: 'Anaya Trivedi', guestPhone: '+91 98244 56789', guestEmail: 'anaya.trivedi@email.com', categoryId: 'cat-deluxe', checkIn: '2026-12-14', checkOut: '2026-12-16', adults: 2, children: 0, amount: 6800, status: 'Completed', assignedRoomId: 'rm-005', rejectionNote: '', createdAt: '2026-12-10' },
    { id: 'bk-075', reference: 'BK-2026-075', guestName: 'Ishaan Rao', guestPhone: '+91 98111 22334', guestEmail: 'ishaan.rao@email.com', categoryId: 'cat-suite', checkIn: '2026-12-26', checkOut: '2026-12-29', adults: 2, children: 0, amount: 16800, status: 'Confirmed', assignedRoomId: 'rm-011', rejectionNote: '', createdAt: '2026-12-08' },
    { id: 'bk-074', reference: 'BK-2026-074', guestName: 'Nisha Shah', guestPhone: '+91 98989 12345', guestEmail: 'nisha.shah@email.com', categoryId: 'cat-standard', checkIn: '2026-12-27', checkOut: '2026-12-29', adults: 1, children: 0, amount: 4200, status: 'Rejected', assignedRoomId: null, rejectionNote: 'No standard rooms available for the requested dates.', createdAt: '2026-12-06' },
    { id: 'bk-073', reference: 'BK-2026-073', guestName: 'Vivaan Kapoor', guestPhone: '+91 97654 32100', guestEmail: 'vivaan.kapoor@email.com', categoryId: 'cat-deluxe', checkIn: '2026-12-10', checkOut: '2026-12-12', adults: 2, children: 1, amount: 6400, status: 'Completed', assignedRoomId: 'rm-001', rejectionNote: '', createdAt: '2026-12-02' },
    { id: 'bk-072', reference: 'BK-2026-072', guestName: 'Aditi Sharma', guestPhone: '+91 93222 44556', guestEmail: 'aditi.sharma@email.com', categoryId: 'cat-standard', checkIn: '2026-12-08', checkOut: '2026-12-09', adults: 1, children: 0, amount: 2200, status: 'Cancelled', assignedRoomId: null, rejectionNote: '', createdAt: '2026-11-28' },
    { id: 'bk-071', reference: 'BK-2026-071', guestName: 'Rohan Verma', guestPhone: '+91 98123 66778', guestEmail: 'rohan.verma@email.com', categoryId: 'cat-superior', checkIn: '2026-12-05', checkOut: '2026-12-07', adults: 2, children: 0, amount: 5600, status: 'Completed', assignedRoomId: 'rm-008', rejectionNote: '', createdAt: '2026-11-20' },
    { id: 'bk-070', reference: 'BK-2026-070', guestName: 'Priya Nair', guestPhone: '+91 90090 88990', guestEmail: 'priya.nair@email.com', categoryId: 'cat-premium', checkIn: '2026-12-01', checkOut: '2026-12-04', adults: 2, children: 2, amount: 20400, status: 'Completed', assignedRoomId: 'rm-012', rejectionNote: '', createdAt: '2026-11-15' },
    { id: 'bk-069', reference: 'BK-2026-069', guestName: 'Aditya Kulkarni', guestPhone: '+91 98765 33445', guestEmail: 'aditya.kulkarni@email.com', categoryId: 'cat-deluxe', checkIn: '2026-11-14', checkOut: '2026-11-16', adults: 2, children: 0, amount: 6400, status: 'Completed', assignedRoomId: 'rm-001', rejectionNote: '', createdAt: '2026-11-10' },
    { id: 'bk-068', reference: 'BK-2026-068', guestName: 'Meera Iyer', guestPhone: '+91 98250 55667', guestEmail: 'meera.iyer@email.com', categoryId: 'cat-superior', checkIn: '2026-11-08', checkOut: '2026-11-10', adults: 1, children: 0, amount: 5800, status: 'Completed', assignedRoomId: 'rm-014', rejectionNote: '', createdAt: '2026-11-05' },
    { id: 'bk-067', reference: 'BK-2026-067', guestName: 'Karan Malhotra', guestPhone: '+91 99090 77889', guestEmail: 'karan.malhotra@email.com', categoryId: 'cat-suite', checkIn: '2026-11-01', checkOut: '2026-11-03', adults: 2, children: 1, amount: 10400, status: 'Completed', assignedRoomId: 'rm-004', rejectionNote: '', createdAt: '2026-10-28' },
    { id: 'bk-066', reference: 'BK-2026-066', guestName: 'Sneha Reddy', guestPhone: '+91 98111 99001', guestEmail: 'sneha.reddy@email.com', categoryId: 'cat-standard', checkIn: '2026-10-24', checkOut: '2026-10-26', adults: 2, children: 0, amount: 4200, status: 'Completed', assignedRoomId: 'rm-010', rejectionNote: '', createdAt: '2026-10-20' },
    { id: 'bk-065', reference: 'BK-2026-065', guestName: 'Vikram Singh', guestPhone: '+91 97654 11223', guestEmail: 'vikram.singh@email.com', categoryId: 'cat-deluxe', checkIn: '2026-10-15', checkOut: '2026-10-18', adults: 2, children: 1, amount: 10200, status: 'Completed', assignedRoomId: 'rm-005', rejectionNote: '', createdAt: '2026-10-15' },
    { id: 'bk-064', reference: 'BK-2026-064', guestName: 'Pooja Bhatt', guestPhone: '+91 93222 66778', guestEmail: 'pooja.bhatt@email.com', categoryId: 'cat-superior', checkIn: '2026-09-22', checkOut: '2026-09-24', adults: 2, children: 0, amount: 5600, status: 'Completed', assignedRoomId: 'rm-008', rejectionNote: '', createdAt: '2026-09-18' },
    { id: 'bk-063', reference: 'BK-2026-063', guestName: 'Arjun Nair', guestPhone: '+91 90090 33445', guestEmail: 'arjun.nair@email.com', categoryId: 'cat-deluxe', checkIn: '2026-09-18', checkOut: '2026-09-20', adults: 2, children: 1, amount: 6400, status: 'Completed', assignedRoomId: 'rm-002', rejectionNote: '', createdAt: '2026-09-14' },
    { id: 'bk-062', reference: 'BK-2026-062', guestName: 'Ananya Ghosh', guestPhone: '+91 98765 88990', guestEmail: 'ananya.ghosh@email.com', categoryId: 'cat-standard', checkIn: '2026-08-25', checkOut: '2026-08-27', adults: 1, children: 0, amount: 4400, status: 'Completed', assignedRoomId: 'rm-013', rejectionNote: '', createdAt: '2026-08-20' },
    { id: 'bk-061', reference: 'BK-2026-061', guestName: 'Rishabh Jain', guestPhone: '+91 98244 22110', guestEmail: 'rishabh.jain@email.com', categoryId: 'cat-suite', checkIn: '2026-08-12', checkOut: '2026-08-15', adults: 2, children: 0, amount: 15600, status: 'Completed', assignedRoomId: 'rm-011', rejectionNote: '', createdAt: '2026-08-08' },
    { id: 'bk-060', reference: 'BK-2026-060', guestName: 'Tanvi Deshpande', guestPhone: '+91 98980 44332', guestEmail: 'tanvi.d@email.com', categoryId: 'cat-deluxe', checkIn: '2026-07-20', checkOut: '2026-07-22', adults: 2, children: 0, amount: 6400, status: 'Completed', assignedRoomId: 'rm-001', rejectionNote: '', createdAt: '2026-07-15' },
    { id: 'bk-059', reference: 'BK-2026-059', guestName: 'Harshad Patel', guestPhone: '+91 98111 55667', guestEmail: 'harshad.patel@email.com', categoryId: 'cat-superior', checkIn: '2026-07-10', checkOut: '2026-07-12', adults: 2, children: 1, amount: 5200, status: 'Completed', assignedRoomId: 'rm-003', rejectionNote: '', createdAt: '2026-07-05' },
    { id: 'bk-058', reference: 'BK-2026-058', guestName: 'Ishita Bansal', guestPhone: '+91 97654 99887', guestEmail: 'ishita.bansal@email.com', categoryId: 'cat-premium', checkIn: '2026-06-25', checkOut: '2026-06-28', adults: 2, children: 2, amount: 20400, status: 'Completed', assignedRoomId: 'rm-012', rejectionNote: '', createdAt: '2026-06-20' },
    { id: 'bk-057', reference: 'BK-2026-057', guestName: 'Nikhil Rao', guestPhone: '+91 93222 33445', guestEmail: 'nikhil.rao@email.com', categoryId: 'cat-standard', checkIn: '2026-06-14', checkOut: '2026-06-16', adults: 1, children: 0, amount: 3800, status: 'Completed', assignedRoomId: 'rm-006', rejectionNote: '', createdAt: '2026-06-10' }
  ],
  enquiries: [
    { id: 'enq-001', name: 'Kavya Shah', email: 'kavya.shah@email.com', phone: '+91 98765 11111', subject: 'Wedding group booking', message: 'Hi, we are planning a wedding reception in February and would like to block 15 rooms for two nights. Could you share group rates and availability?', date: '2026-12-18', status: 'Pending', adminNote: '' },
    { id: 'enq-002', name: 'Rahul Patel', email: 'rahul.p@email.com', phone: '+91 98250 22222', subject: 'Airport pickup facility', message: 'Do you offer airport pickup from Rajkot International Airport? Our flight lands at 11:40 PM.', date: '2026-12-18', status: 'Pending', adminNote: '' },
    { id: 'enq-003', name: 'Sana Merchant', email: 'sana.m@email.com', phone: '+91 98980 33333', subject: 'Early check-in request', message: 'We are arriving early morning around 8 AM. Is early check-in possible for a Deluxe room?', date: '2026-12-17', status: 'Approved', adminNote: 'Early check-in approved subject to availability. Front desk notified.' },
    { id: 'enq-004', name: 'Arjun Vora', email: 'arjun.v@email.com', phone: '+91 99090 44444', subject: 'Corporate tariff', message: 'Our company is looking for a preferred corporate rate for quarterly business visits. Please share your corporate tariff card.', date: '2026-12-16', status: 'Approved', adminNote: 'Shared corporate tariff. Awaiting response.' },
    { id: 'enq-005', name: 'Diya Mehta', email: 'diya.m@email.com', phone: '+91 98111 55555', subject: 'Restaurant timings', message: 'What are the restaurant and room service timings during the holiday season?', date: '2026-12-15', status: 'Approved', adminNote: 'Responded with festive timings.' },
    { id: 'enq-006', name: 'Neha Kulkarni', email: 'neha.k@email.com', phone: '+91 97654 66666', subject: 'Pet policy query', message: 'Do you allow small pets in the rooms? We have a 4-year old Labrador.', date: '2026-12-14', status: 'Rejected', adminNote: 'Pets are not permitted on property. Politely declined.' },
    { id: 'enq-007', name: 'Siddharth Jain', email: 'sid.j@email.com', phone: '+91 93222 77777', subject: 'Late checkout request', message: 'We have an evening flight. Can we request a late checkout around 6 PM on 20 Dec?', date: '2026-12-13', status: 'Rejected', adminNote: 'Late checkout not available due to high occupancy. Suggested luggage room.' }
  ]
};

let state = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.categories && parsed.rooms && parsed.bookings && parsed.enquiries) {
        parsed.rooms.forEach((room, index) => {
          if (!room.imageUrl) room.imageUrl = ROOM_IMAGE_URLS[index % ROOM_IMAGE_URLS.length];
        });
        state = parsed;
        return;
      }
    }
  } catch (e) { /* ignore */ }
  state = JSON.parse(JSON.stringify(SEED));
  saveState();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

const DB = {
  reset() {
    state = JSON.parse(JSON.stringify(SEED));
    saveState();
  },

  categories() { return state.categories; },
  rooms() { return state.rooms; },
  bookings() { return state.bookings; },
  enquiries() { return state.enquiries; },

  publicRooms() {
    return state.rooms
      .filter(r => r.status === 'Available' && r.published)
      .map(r => {
        const category = this.category(r.categoryId);
        const template = STAYORA.rooms.find(room => room.categoryId === r.categoryId) || STAYORA.rooms[0];
        return {
          id: r.id,
          slug: r.id,
          roomId: r.id,
          name: `${category ? category.name : 'Room'} · Room ${r.number}`,
          short: category ? category.description : template.short,
          long: category ? category.description : template.long,
          price: r.price,
          capacity: `${r.maxAdults} Adult${r.maxAdults === 1 ? '' : 's'}${r.maxChildren ? ` · ${r.maxChildren} Child${r.maxChildren === 1 ? '' : 'ren'}` : ''}`,
          beds: template.beds,
          size: template.size,
          images: [r.imageUrl, template.images[1], template.images[2]],
          amenities: template.amenities,
          categoryId: r.categoryId,
          number: r.number,
          floor: r.floor
        };
      });
  },

  publicRoom(id) {
    return this.publicRooms().find(r => r.id === id) || null;
  },

  category(id) { return state.categories.find(c => c.id === id) || null; },
  room(id) { return state.rooms.find(r => r.id === id) || null; },
  booking(id) { return state.bookings.find(b => b.id === id) || null; },
  enquiry(id) { return state.enquiries.find(e => e.id === id) || null; },

  roomCountForCategory(id) { return state.rooms.filter(r => r.categoryId === id).length; },
  bookingCountForCategory(id) { return state.bookings.filter(b => b.categoryId === id).length; },

  nextRoomId() {
    const nums = state.rooms.map(r => parseInt(String(r.id).replace('rm-', ''), 10)).filter(n => !isNaN(n));
    return 'rm-' + String((nums.length ? Math.max(...nums) : 0) + 1).padStart(3, '0');
  },

  nextBookingRef() {
    const nums = state.bookings.map(b => {
      const m = String(b.reference).match(/(\d+)$/);
      return m ? parseInt(m[1], 10) : 0;
    });
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return 'BK-2026-' + String(next).padStart(3, '0');
  },

  createBooking(data) {
    const room = this.publicRoom(data.roomId);
    if (!room) throw new Error('Invalid room selection.');

    const adults = Number(data.adults);
    const children = Number(data.children);
    const nights = Math.max(0, Math.round((new Date(data.checkOut) - new Date(data.checkIn)) / 86400000));
    if (!data.checkIn || !data.checkOut || nights < 1) {
      throw new Error('Please choose valid stay dates.');
    }
    if (!data.guestName || !data.guestEmail || !data.guestPhone) {
      throw new Error('Please complete the guest information.');
    }

    const booking = {
      id: 'bk-' + Date.now(),
      reference: this.nextBookingRef(),
      guestName: data.guestName,
      guestPhone: data.guestPhone,
      guestEmail: data.guestEmail,
      categoryId: room.categoryId,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      adults,
      children,
      amount: room.price * nights,
      status: 'Pending',
      assignedRoomId: null,
      rejectionNote: '',
      requests: data.requests || '',
      createdAt: new Date().toISOString().slice(0, 10)
    };

    state.bookings.push(booking);
    saveState();
    return booking;
  },

  saveCategory(data, id) {
    const name = data.name.trim();
    if (id) {
      const c = this.category(id);
      if (c) Object.assign(c, { name, description: data.description.trim(), active: data.active });
    } else {
      let slug = 'cat-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      const base = slug;
      let i = 1;
      while (state.categories.some(c => c.id === slug)) { slug = base + '-' + (++i); }
      state.categories.push({ id: slug, name, description: data.description.trim(), active: data.active });
    }
    saveState();
  },

  deleteCategory(id) {
    state.categories = state.categories.filter(c => c.id !== id);
    saveState();
  },

  setCategoryActive(id, active) {
    const c = this.category(id);
    if (c) { c.active = active; saveState(); }
  },

  saveRoom(data, id) {
    if (id) {
      const r = this.room(id);
      if (r) Object.assign(r, data);
    } else {
      state.rooms.push({ id: this.nextRoomId(), ...data });
    }
    saveState();
  },

  toggleRoomPublished(id) {
    const r = this.room(id);
    if (r) { r.published = !r.published; saveState(); }
  },

  setRoomStatus(id, status) {
    const r = this.room(id);
    if (r) { r.status = status; saveState(); }
  },

  approveBooking(id, roomId) {
    const b = this.booking(id);
    if (b) { b.status = 'Confirmed'; b.assignedRoomId = roomId; b.rejectionNote = ''; saveState(); }
  },

  rejectBooking(id, note) {
    const b = this.booking(id);
    if (b) { b.status = 'Rejected'; b.rejectionNote = note || ''; b.assignedRoomId = null; saveState(); }
  },

  isRoomEligible(room, booking) {
    if (!room || !booking) return false;
    if (room.categoryId !== booking.categoryId) return false;
    if (room.status !== 'Available') return false;
    if (!room.published) return false;
    if (booking.adults > room.maxAdults) return false;
    if (booking.children > (room.maxChildren || 0)) return false;
    const conflict = state.bookings.some(b =>
      b.id !== booking.id &&
      b.status === 'Confirmed' &&
      b.assignedRoomId === room.id &&
      b.checkIn < booking.checkOut &&
      b.checkOut > booking.checkIn
    );
    return !conflict;
  },

  eligibleRoomsFor(booking) {
    return state.rooms.filter(r => this.isRoomEligible(r, booking));
  },

  setEnquiryStatus(id, status) {
    const e = this.enquiry(id);
    if (e) { e.status = status; saveState(); }
  },

  setEnquiryNote(id, note) {
    const e = this.enquiry(id);
    if (e) { e.adminNote = note; saveState(); }
  },

  stats() {
    const rooms = state.rooms, bookings = state.bookings, enquiries = state.enquiries;
    return {
      totalRooms: rooms.length,
      availableRooms: rooms.filter(r => r.status === 'Available').length,
      maintenanceRooms: rooms.filter(r => r.status === 'Maintenance').length,
      inactiveRooms: rooms.filter(r => r.status === 'Inactive').length,
      totalBookings: bookings.length,
      pendingBookings: bookings.filter(b => b.status === 'Pending').length,
      confirmedBookings: bookings.filter(b => b.status === 'Confirmed').length,
      totalEnquiries: enquiries.length,
      pendingEnquiries: enquiries.filter(e => e.status === 'Pending').length
    };
  },

  bookingsByMonth() {
    const ref = new Date(DEMO_TODAY + 'T12:00:00');
    const months = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(ref.getFullYear(), ref.getMonth() - i, 1);
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      months.push({ key, label: d.toLocaleString('en-US', { month: 'short' }) });
    }
    return months.map(m => ({
      ...m,
      count: state.bookings.filter(b => String(b.createdAt || '').slice(0, 7) === m.key).length
    }));
  }
};

loadState();