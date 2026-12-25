package club.lab00;

import java.util.List;

/** Adds up the fees of the month. There is no Spring here yet. */
public class Treasury {

    public int total(List<Fee> fees) {
        int total = 0;
        for (Fee fee : fees) {
            total = total + fee.amount(); // put the breakpoint on this line
        }
        return total;
    }
}
