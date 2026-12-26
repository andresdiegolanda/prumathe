package club.lab46;

/** A court of the club, booked by a member. */
public record Booking(int id, int memberId, int court) {
}
