package club.lab05;

import java.util.List;

/** Receives a form when it is created, and writes every booking on it. */
public class BookingDesk {

    private final BookingForm form;

    public BookingDesk(BookingForm form) {
        this.form = form;
    }

    public List<String> book(String member, String court) {
        form.write(court + " for " + member);
        return form.lines();
    }

    BookingForm form() {
        return form;
    }
}
