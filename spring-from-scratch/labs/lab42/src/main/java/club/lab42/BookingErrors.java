package club.lab42;

import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** Writes the response of an exception, for every controller. Only with the profile own-errors. */
@RestControllerAdvice
@Profile("own-errors")
public class BookingErrors {

    @ExceptionHandler
    public ResponseEntity<Map<String, String>> notFound(BookingNotFoundException exception) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("problem", exception.getMessage()));
    }
}
