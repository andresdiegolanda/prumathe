package club.lab19.fees;

import club.lab19.Audited;

/** The fees of the club. The bodies are empty: only the signatures matter here. */
public class FeeService {

    public void pay(String member) {
    }

    @Audited
    public void pay(String member, int amount) {
    }

    public int debtOf(String member) {
        return 0;
    }

    public void closeYear() {
    }
}
