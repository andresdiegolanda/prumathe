package club.lab57;

import java.util.NoSuchElementException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** The status that whoever calls receives when a controller ends with an exception. */
@RestControllerAdvice
public class ClubErrors {

    @ExceptionHandler(NoSuchElementException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public void nothingThere() {
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public void refusedByTheTables() {
    }

    @ExceptionHandler(PaymentRejectedException.class)
    @ResponseStatus(HttpStatus.PAYMENT_REQUIRED)
    public void theBankSaidNo() {
    }

    @ExceptionHandler(GatewayDownException.class)
    @ResponseStatus(HttpStatus.SERVICE_UNAVAILABLE)
    public void theBankDidNotAnswer() {
    }
}
