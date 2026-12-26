package club.lab45.app.bookings;

/** A court that a member booked. */
public record Booking(int id, int memberId, int court) {
}
