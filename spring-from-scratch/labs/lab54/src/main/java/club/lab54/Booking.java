package club.lab54;

/** A court booked by a member. */
public record Booking(int id, int memberId, int court) {
}
