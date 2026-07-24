const STORAGE_KEY = "salon_bookings";

const DEFAULT_BOOKINGS = [
  {
    id: 1,
    service: "Hair Cut & Styling",
    name: "Ahmed Ali",
    email: "ahmed.ali@example.com",
    phone: "03001234567",
    date: "2026-07-28",
    time: "10:00 AM",
    notes: "Requires a senior stylist."
  },
  {
    id: 2,
    service: "Aromatherapy Massage",
    name: "Sara Khan",
    email: "sara.k@example.com",
    phone: "03217654321",
    date: "2026-07-29",
    time: "02:00 PM",
    notes: "Deep pressure preferred."
  },
  {
    id: 3,
    service: "Hydrating Facial",
    name: "Ali Raza",
    email: "ali.raza@example.com",
    phone: "03339876543",
    date: "2026-07-30",
    time: "11:30 AM",
    notes: "Sensitive skin type."
  },
  {
    id: 4,
    service: "Nourishing Hair Spa",
    name: "Fatima Noor",
    email: "fatima.n@example.com",
    phone: "03451122334",
    date: "2026-08-01",
    time: "04:00 PM",
    notes: "Steam treatment needed."
  }
];

export function getBookings() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BOOKINGS));
    return DEFAULT_BOOKINGS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_BOOKINGS;
  }
}

export function saveBooking(booking) {
  const bookings = getBookings();
  const newBooking = {
    ...booking,
    id: booking.id || Date.now() // generate a unique ID if not present
  };
  const updated = [newBooking, ...bookings];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteBooking(id) {
  const bookings = getBookings();
  const updated = bookings.filter((b) => Number(b.id) !== Number(id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
