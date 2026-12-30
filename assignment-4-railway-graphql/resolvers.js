const { randomInt } = require('crypto');
const { GraphQLError } = require('graphql');
const { trains, passengers, bookings } = require('./data');

// Custom error with a machine-readable code in "extensions"
function fail(message, code) {
  return new GraphQLError(message, null, null, null, null, null, { code });
}

// Wrap stored records so nested fields are resolved only when requested
function toPassenger(passenger) {
  return {
    ...passenger,
    bookings: () => bookings.filter((b) => b.passengerId === passenger.id).map(toBooking),
  };
}

function toBooking(booking) {
  return {
    pnr: booking.pnr,
    seatClass: booking.seatClass,
    status: booking.status,
    train: () => trains.find((t) => t.id === booking.trainId),
    passenger: () => toPassenger(passengers.find((p) => p.id === booking.passengerId)),
  };
}

function generatePNR() {
  let pnr;
  do {
    pnr = String(randomInt(1000000000, 10000000000)); // 10 digits
  } while (bookings.some((b) => b.pnr === pnr));
  return pnr;
}

module.exports = {
  searchTrains: ({ source, destination }) => {
    const clean = (s) => s.trim().toLowerCase();
    return trains.filter(
      (t) => clean(t.source) === clean(source) && clean(t.destination) === clean(destination)
    );
  },

  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) throw fail(`No booking found for PNR ${pnr}`, 'BOOKING_NOT_FOUND');
    return toBooking(booking);
  },

  bookTicket: ({ input }) => {
    const train = trains.find((t) => t.id === input.trainId);
    if (!train) throw fail('Train not found', 'TRAIN_NOT_FOUND');
    if (!passengers.some((p) => p.id === input.passengerId)) {
      throw fail('Passenger not found', 'PASSENGER_NOT_FOUND');
    }
    if (train.availableSeats <= 0) throw fail(`No seats available on ${train.name}`, 'NO_SEATS');

    // Check and deduct run synchronously, so two requests cannot take the same seat
    train.availableSeats -= 1;
    const booking = {
      pnr: generatePNR(),
      trainId: train.id,
      passengerId: input.passengerId,
      seatClass: input.seatClass,
      status: 'CONFIRMED',
    };
    bookings.push(booking);
    return toBooking(booking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) throw fail(`No booking found for PNR ${pnr}`, 'BOOKING_NOT_FOUND');
    if (booking.status === 'CANCELLED') throw fail('Ticket is already cancelled', 'ALREADY_CANCELLED');
    booking.status = 'CANCELLED';
    trains.find((t) => t.id === booking.trainId).availableSeats += 1;
    return toBooking(booking);
  },
};
