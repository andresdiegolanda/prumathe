package club.lab05;

/** What a court costs. It never changes, so everybody can share one. */
public class PriceList {

    public int priceOf(String court) {
        return court.equals("Court 1") ? 20 : 15;
    }
}
