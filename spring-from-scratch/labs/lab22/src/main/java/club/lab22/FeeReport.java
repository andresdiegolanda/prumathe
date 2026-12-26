package club.lab22;

/** Adds up what is owed. It asks for the book in its constructor and does not mention Spring. */
class FeeReport {

    private final FeeBook book;

    FeeReport(FeeBook book) {
        this.book = book;
    }

    int owed() {
        return book.fees().stream().mapToInt(Fee::amount).sum();
    }
}
