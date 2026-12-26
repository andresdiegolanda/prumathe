package club.lab30;

/** The bank does not answer. Unchecked: it extends RuntimeException. */
public class GatewayDownException extends RuntimeException {

    public GatewayDownException(String message) {
        super(message);
    }
}
