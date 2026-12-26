package club.lab28;

import org.springframework.transaction.support.TransactionSynchronizationManager;

/** Asks Spring whether the code that is running now is inside a transaction. */
public final class CurrentTransaction {

    private CurrentTransaction() {
    }

    public static String describe() {
        if (!TransactionSynchronizationManager.isActualTransactionActive()) {
            return "no transaction";
        }
        return TransactionSynchronizationManager.isCurrentTransactionReadOnly()
                ? "in a transaction, read only"
                : "in a transaction";
    }
}
