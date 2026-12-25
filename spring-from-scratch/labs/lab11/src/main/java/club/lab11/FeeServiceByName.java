package club.lab11;

import org.springframework.stereotype.Service;

/** The parameter is called like one of the beans. */
@Service
public class FeeServiceByName {

    private final PaymentChannel channel;

    public FeeServiceByName(PaymentChannel cashChannel) {
        this.channel = cashChannel;
    }

    public String charge(Fee fee) {
        return channel.collect(fee);
    }
}
