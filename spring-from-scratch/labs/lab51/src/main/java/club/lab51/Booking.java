package club.lab51;

/** A court, booked by a member. */
public record Booking(int id, int memberId, int court) {
}
