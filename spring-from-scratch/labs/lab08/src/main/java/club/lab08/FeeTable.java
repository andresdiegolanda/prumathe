package club.lab08;

/** What the club charges. The expressions of FeeNotice read it by the name of its bean. */
public class FeeTable {

    public int getMonthly() {
        return 20;
    }

    public int withDiscount(int percent) {
        return getMonthly() * (100 - percent) / 100;
    }
}
