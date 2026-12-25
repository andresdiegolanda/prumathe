package club.lab10;

import java.util.Optional;
import org.springframework.stereotype.Service;

/** The front desk. The type in its constructor says that the receipts may be missing. */
@Service
public class DeskService {

    private final Optional<Receipts> receipts;

    public DeskService(Optional<Receipts> receipts) {
        this.receipts = receipts;
    }

    public boolean sendsReceipts() {
        return receipts.isPresent();
    }
}
