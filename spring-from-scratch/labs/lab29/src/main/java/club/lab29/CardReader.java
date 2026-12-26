package club.lab29;

/** A pretend card reader: it declines the card of Bruno, and accepts all the others. */
final class CardReader {

    private CardReader() {
    }

    static void charge(String member) {
        if (member.equals("Bruno")) {
            throw new IllegalStateException("card declined");
        }
    }
}
