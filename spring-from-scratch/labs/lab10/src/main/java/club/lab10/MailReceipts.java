package club.lab10;

import org.springframework.stereotype.Component;

/** The only candidate for Receipts. Some experiments leave it out of the container. */
@Component
public class MailReceipts implements Receipts {

    @Override
    public String send(String member) {
        return "receipt by mail";
    }
}
