package club.lab29;

import org.springframework.transaction.support.TransactionSynchronizationManager;

/** Says in which transaction the code is running. Spring names each one after the method that opened it. */
final class Transactions {

    private Transactions() {
    }

    static String current() {
        if (!TransactionSynchronizationManager.isActualTransactionActive()) {
            return "no transaction";
        }
        return TransactionSynchronizationManager.getCurrentTransactionName().replace("club.lab29.", "");
    }
}
