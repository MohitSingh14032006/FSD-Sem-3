// In-memory data: it resets when the server restarts
const trains = [
  { id: '1', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Delhi', destination: 'Mumbai', availableSeats: 50 },
  { id: '2', trainNumber: '12301', name: 'Howrah Rajdhani', source: 'Delhi', destination: 'Kolkata', availableSeats: 30 },
  { id: '3', trainNumber: '12953', name: 'August Kranti Rajdhani', source: 'Delhi', destination: 'Mumbai', availableSeats: 1 },
];

const passengers = [
  { id: '1', name: 'Aarav Sharma', age: 28 },
  { id: '2', name: 'Priya Singh', age: 34 },
];

const bookings = [];

module.exports = { trains, passengers, bookings };
