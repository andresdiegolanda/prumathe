package club.lab11;

import org.springframework.stereotype.Service;

/** Asks for a channel, and says nothing about which one. */
@Service
public class FeeService {

    private final PaymentChannel channel;

    public FeeService(PaymentChannel channel) {
        this.channel = channel;
    }

    public String charge(Fee fee) {
        return channel.collect(fee);
    }
}
