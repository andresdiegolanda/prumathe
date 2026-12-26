package club.lab22;

import java.util.ArrayList;
import java.util.List;

/** The fees still to be paid. It can change: whoever adds a fee changes it for everybody that shares it. */
class FeeBook {

    private final List<Fee> fees = new ArrayList<>();

    FeeBook(Fee... fees) {
        this.fees.addAll(List.of(fees));
    }

    void add(Fee fee) {
        fees.add(fee);
    }

    int size() {
        return fees.size();
    }

    List<Fee> fees() {
        return List.copyOf(fees);
    }
}
