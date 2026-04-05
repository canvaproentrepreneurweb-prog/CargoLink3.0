window.CARGOLINK_TRACKING_DATA = {
  "SKH009960661663S": {
    shipmentType: "Fret aerien",
    sender: "Global Trade Export LLC",
    recipient: "Amina B.",
    origin: "Chicago, USA",
    destination: "Paris, France",
    eta: "2026-03-31",
    weight: "8.4 kg",
    pieces: "1 colis",
    currentStatus: "En transit international",
    history: [
      { date: "2026-03-24 08:40", location: "Chicago, USA", status: "Colis enregistre", done: true },
      { date: "2026-03-24 14:25", location: "Chicago Hub", status: "Controle securite valide", done: true },
      { date: "2026-03-25 06:15", location: "New York Air Gateway", status: "Depart vers destination", done: true },
      { date: "2026-03-26 11:55", location: "Paris CDG", status: "Arrivee au hub destination", done: true },
      { date: "2026-03-27 09:20", location: "Paris Dispatch Center", status: "En transit international", done: true },
      { date: "2026-03-31 00:00", location: "Paris, France", status: "Livraison prevue", done: false }
    ]
  },
  "CLK20260327001": {
    shipmentType: "Transport routier",
    sender: "CargoLink Lyon",
    recipient: "Maison Retail Group",
    origin: "Lyon, France",
    destination: "Bruxelles, Belgique",
    eta: "2026-03-29",
    weight: "129 kg",
    pieces: "5 colis",
    currentStatus: "En cours d'acheminement",
    history: [
      { date: "2026-03-27 07:20", location: "Lyon", status: "Colis pris en charge", done: true },
      { date: "2026-03-27 12:05", location: "Dijon", status: "Transit regional", done: true },
      { date: "2026-03-28 06:00", location: "Lille", status: "Tri final", done: false },
      { date: "2026-03-29 11:00", location: "Bruxelles", status: "Livraison prevue", done: false }
    ]
  },
  "USA20260329001": {
    shipmentType: "Fret aerien",
    sender: "CargoLink Export Hub",
    recipient: "Michael R.",
    origin: "Frankfurt, Germany",
    destination: "New York, NY, USA",
    eta: "2026-03-31",
    weight: "12.3 kg",
    pieces: "2 parcels",
    currentStatus: "In transit",
    history: [
      { date: "2026-03-27 09:10", location: "Frankfurt, Germany", status: "Shipment received", done: true },
      { date: "2026-03-27 14:55", location: "Frankfurt Air Hub", status: "Security check completed", done: true },
      { date: "2026-03-28 05:40", location: "Transatlantic Flight", status: "Departed origin country", done: true },
      { date: "2026-03-29 13:20", location: "JFK Gateway, NY", status: "Arrived at destination hub", done: true },
      { date: "2026-03-30 08:15", location: "Queens Dispatch Center, NY", status: "In transit", done: true },
      { date: "2026-03-31 18:00", location: "New York, NY, USA", status: "Out for delivery", done: false }
    ]
  },
  "USA20260329002": {
    shipmentType: "Ground delivery",
    sender: "CargoLink California",
    recipient: "Ashley T.",
    origin: "Los Angeles, CA, USA",
    destination: "Houston, TX, USA",
    eta: "2026-03-30",
    weight: "6.7 kg",
    pieces: "1 parcel",
    currentStatus: "In transit",
    history: [
      { date: "2026-03-28 08:25", location: "Los Angeles, CA", status: "Shipment received", done: true },
      { date: "2026-03-28 13:05", location: "Riverside Hub, CA", status: "Sorted at origin facility", done: true },
      { date: "2026-03-29 07:35", location: "Phoenix, AZ", status: "In transit", done: true },
      { date: "2026-03-29 18:40", location: "El Paso, TX", status: "Regional transit", done: true },
      { date: "2026-03-30 07:20", location: "Houston, TX", status: "Arrived at local facility", done: false },
      { date: "2026-03-30 14:30", location: "Houston, TX, USA", status: "Out for delivery", done: false }
    ]
  }
};
