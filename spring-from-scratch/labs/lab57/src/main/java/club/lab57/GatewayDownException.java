package club.lab57;

/** The bank did not answer. */
public class GatewayDownException extends RuntimeException {

    public GatewayDownException(String message) {
        super(message);
    }
}
