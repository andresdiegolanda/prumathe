package club.lab47;

/** A court, booked by a member. A new booking has no id until the club keeps it. */
public record Booking(Integer id, int memberId, int court) {
}
