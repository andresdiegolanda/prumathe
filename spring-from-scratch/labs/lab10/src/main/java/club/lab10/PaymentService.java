package club.lab10;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/** Records payments. If the container has a Receipts, it uses it; if not, it has a default. */
@Service
public class PaymentService {

    private Receipts receipts = member -> "no receipt";

    @Autowired(required = false)
    public void setReceipts(Receipts receipts) {
        System.out.println("setReceipts() runs");
        this.receipts = receipts;
    }

    public String pay(String member) {
        return member + " paid: " + receipts.send(member);
    }
}
