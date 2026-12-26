package club.lab42;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/** There is no such booking. The annotation says what that means in HTTP: a 404. */
@ResponseStatus(HttpStatus.NOT_FOUND)
public class BookingNotFoundException extends RuntimeException {

    public BookingNotFoundException(int id) {
        super("There is no booking " + id);
    }
}
