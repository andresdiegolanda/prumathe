package club.lab52;

import java.util.ArrayList;
import java.util.List;
import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

/** The fees of the club. The rules are written above the methods, and no method checks anything. */
@Service
public class FeeService {

    private final List<Receipt> issued = new ArrayList<>();

    /** Only the treasurer collects. */
    @PreAuthorize("hasRole('TREASURER')")
    public void collect(String member) {
        System.out.println("collected: " + member);
    }

    /** It has no rule of its own, and calls the method that has one. */
    public void collectBoth(String first, String second) {
        this.collect(first);
        this.collect(second);
    }

    /** Each one receives only their own receipt. The owner is known when the receipt exists. */
    @PostAuthorize("returnObject.owner == authentication.name")
    public Receipt issueReceipt(String owner) {
        Receipt receipt = new Receipt(issued.size() + 1, owner);
        issued.add(receipt);
        System.out.println("issued: receipt " + receipt.number() + ", of " + owner);
        return receipt;
    }

    public int issuedReceipts() {
        return issued.size();
    }
}
