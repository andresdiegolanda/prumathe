package club.lab57;

import org.springframework.boot.actuate.health.Health;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.stereotype.Component;

/** The part of health that the club adds: how the gateway that charges the fees is. */
@Component
public class PaymentGatewayHealthIndicator implements HealthIndicator {

    private final PaymentGateway gateway;

    public PaymentGatewayHealthIndicator(PaymentGateway gateway) {
        this.gateway = gateway;
    }

    @Override
    public Health health() {
        String answer = gateway.howAreYou();
        Health.Builder health = switch (answer) {
            case "ready" -> Health.up();
            case "maintenance" -> Health.outOfService();
            case "broken" -> Health.down();
            default -> Health.unknown();
        };
        return health.withDetail("answer", answer).build();
    }
}
