package club.lab29;

import org.springframework.transaction.TransactionStatus;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.transaction.support.TransactionSynchronizationManager;

/** One method for each propagation. Each one says what it has when it runs. */
public class SevenWays {

    @Transactional(propagation = Propagation.REQUIRED)
    public String required() {
        return look();
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public String requiresNew() {
        return look();
    }

    @Transactional(propagation = Propagation.SUPPORTS)
    public String supports() {
        return look();
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public String mandatory() {
        return look();
    }

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public String notSupported() {
        return look();
    }

    @Transactional(propagation = Propagation.NEVER)
    public String never() {
        return look();
    }

    @Transactional(propagation = Propagation.NESTED)
    public String nested() {
        return look();
    }

    private String look() {
        if (!TransactionSynchronizationManager.isActualTransactionActive()) {
            return "none";
        }
        TransactionStatus status = TransactionAspectSupport.currentTransactionStatus();
        if (status.isNewTransaction()) {
            return "opens one";
        }
        return status.hasSavepoint() ? "savepoint" : "joins";
    }
}
