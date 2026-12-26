package club.lab43;

/** A court booked by a member. The client and the server of this lab share this class to keep it short. */
public record Booking(int id, int memberId, int court) {
}
