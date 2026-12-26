package club.lab18;

import org.springframework.stereotype.Component;

/** Another bean of the club. It has no method named pay, so the aspect has nothing to do here. */
@Component
public class BookingDesk {

    public void book(String member) {
        System.out.println("booked: " + member);
    }
}
