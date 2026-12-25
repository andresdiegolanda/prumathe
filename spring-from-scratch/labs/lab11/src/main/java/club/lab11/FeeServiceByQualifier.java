package club.lab11;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

/** The qualifier says which channel this service needs. */
@Service
public class FeeServiceByQualifier {

    private final PaymentChannel channel;

    public FeeServiceByQualifier(@Qualifier("cashChannel") PaymentChannel channel) {
        this.channel = channel;
    }

    public String charge(Fee fee) {
        return channel.collect(fee);
    }

    PaymentChannel channel() {
        return channel;
    }
}
