package club.lab25;

/** A fee, with the name of the member who has to pay it. */
public record Fee(int id, String member, int amount) {
}
