package club.lab48;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** The web layer: it turns a request into a call to the service, and its answer into a response. */
@RestController
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    /** 200 with the booking, or 404 if there is none with that number. */
    @GetMapping("/bookings/{id}")
    public ResponseEntity<Booking> one(@PathVariable long id) {
        return ResponseEntity.of(service.find(id));
    }
}
