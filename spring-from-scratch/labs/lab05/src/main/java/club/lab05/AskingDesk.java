package club.lab05;

import java.util.List;
import org.springframework.beans.factory.ObjectProvider;

/** Receives a way to ask the container for forms, and asks for one in each booking. */
public class AskingDesk {

    private final ObjectProvider<BookingForm> forms;

    public AskingDesk(ObjectProvider<BookingForm> forms) {
        this.forms = forms;
    }

    public List<String> book(String member, String court) {
        BookingForm form = forms.getObject();
        form.write(court + " for " + member);
        return form.lines();
    }
}
