package club.lab56;

import org.springframework.stereotype.Component;

/** The payment gateway, simulated: a test decides what it answers when somebody asks how it is. */
@Component
public class PaymentGateway {

    private volatile String answer = "ready";

    public String howAreYou() {
        return answer;
    }

    void answerFromNowOn(String answer) {
        this.answer = answer;
    }
}
