package club.lab28;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.Connection;
import java.sql.ResultSet;
import java.util.Arrays;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionStatus;
import org.springframework.transaction.annotation.EnableTransactionManagement;
import org.springframework.transaction.interceptor.TransactionInterceptor;
import org.springframework.transaction.support.DefaultTransactionDefinition;

/** Each experiment starts its own context, with a new database. The receipt R-100 is already used. */
class TransactionalTest {

    /** Two writes with nothing around them: the second one fails, and the first one stays. */
    @Test
    @Order(1)
    void looseCharge() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            LooseFeeService fees = context.getBean(LooseFeeService.class);

            System.out.println("before: " + feeOfAna(context));
            assertThrows(DuplicateKeyException.class, () -> fees.charge(1, "R-100"));
            System.out.println("DuplicateKeyException");
            System.out.println("after: " + feeOfAna(context));

            assertEquals("paid = true, payments = 0", feeOfAna(context));
        }
    }

    /** The transaction manager, used by hand. Another connection sees the change after the commit. */
    @Test
    @Order(2)
    void byHand() throws Exception {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            PlatformTransactionManager manager = context.getBean(PlatformTransactionManager.class);
            JdbcTemplate jdbc = context.getBean(JdbcTemplate.class);

            TransactionStatus transaction = manager.getTransaction(new DefaultTransactionDefinition());
            jdbc.update("UPDATE fee SET paid = TRUE WHERE id = 1");
            jdbc.update("INSERT INTO payment (fee_id, amount, receipt) VALUES (1, 50, 'R-101')");
            String inside = feeOfAna(context);
            boolean before = paidForAnotherConnection(context);
            manager.commit(transaction);
            boolean after = paidForAnotherConnection(context);

            System.out.println("inside the transaction: " + inside);
            System.out.println("another connection, before the commit: paid = " + before);
            System.out.println("another connection, after the commit: paid = " + after);

            assertEquals("paid = true, payments = 1", inside);
            assertFalse(before);
            assertTrue(after);
        }
    }

    /** The same failure as in looseCharge, on the annotated method: the first write is undone too. */
    @Test
    @Order(3)
    void failedCharge() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            System.out.println("before: " + feeOfAna(context));
            assertThrows(DuplicateKeyException.class, () -> fees.charge(1, "R-100"));
            System.out.println("DuplicateKeyException");
            System.out.println("after: " + feeOfAna(context));

            assertEquals("paid = false, payments = 0", feeOfAna(context));
        }
    }

    /** Who opens and closes the transaction: a proxy, with its TransactionInterceptor. */
    @Test
    @Order(4)
    void proxyInFront() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);
            LooseFeeService loose = context.getBean(LooseFeeService.class);

            System.out.println("feeService: " + kindOf(fees));
            System.out.println("looseFeeService: " + kindOf(loose));
            fees.charge(1, "R-101");
            System.out.println("after: " + feeOfAna(context));

            assertEquals("CGLIB proxy", kindOf(fees));
            assertEquals("no proxy", kindOf(loose));
            assertEquals("paid = true, payments = 1", feeOfAna(context));

            // What the debugger shows in the stack of a call is also in the stack of its exception.
            Exception failure = assertThrows(DuplicateKeyException.class, () -> fees.charge(1, "R-100"));
            assertTrue(Arrays.stream(failure.getStackTrace())
                    .anyMatch(frame -> frame.getClassName().equals(TransactionInterceptor.class.getName())));
        }
    }

    /** The annotation on the class, and a method with its own. */
    @Test
    @Order(5)
    void onTheClass() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            TreasuryService treasury = context.getBean(TreasuryService.class);

            System.out.println("the test: " + CurrentTransaction.describe());
            treasury.newMonth();
            int unpaid = treasury.unpaidFees();
            System.out.println("unpaid fees: " + unpaid);

            assertEquals("no transaction", CurrentTransaction.describe());
            assertEquals(3, unpaid);
        }
    }

    /** The annotation is there, but nobody looks for it: no proxy, no transaction and no warning. */
    @Test
    @Order(6)
    void notEnabled() {
        try (var context = new AnnotationConfigApplicationContext(NotEnabledConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            System.out.println("feeService: " + kindOf(fees));
            assertThrows(DuplicateKeyException.class, () -> fees.charge(1, "R-100"));
            System.out.println("DuplicateKeyException");
            System.out.println("after: " + feeOfAna(context));

            assertEquals("no proxy", kindOf(fees));
            assertEquals("paid = true, payments = 0", feeOfAna(context));
        }
    }

    /** With no transaction manager the context starts, and the first call is the one that fails. */
    @Test
    @Order(7)
    void noManager() {
        try (var context = new AnnotationConfigApplicationContext(NoManagerConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            System.out.println("feeService: " + kindOf(fees));
            assertThrows(NoSuchBeanDefinitionException.class, () -> fees.charge(1, "R-101"));
            System.out.println("NoSuchBeanDefinitionException");
            System.out.println("after: " + feeOfAna(context));

            assertEquals("CGLIB proxy", kindOf(fees));
            assertEquals("paid = false, payments = 0", feeOfAna(context));
        }
    }

    @Configuration
    @Import(DataConfig.class)
    static class NotEnabledConfig {

        @Bean
        PlatformTransactionManager transactionManager(DataSource dataSource) {
            return new DataSourceTransactionManager(dataSource);
        }
    }

    @Configuration
    @EnableTransactionManagement
    @Import(DataConfig.class)
    static class NoManagerConfig {
    }

    /** The first fee of Ana, which is the number 1: whether it is paid, and how many payments it has. */
    private static String feeOfAna(AnnotationConfigApplicationContext context) {
        JdbcTemplate jdbc = context.getBean(JdbcTemplate.class);
        return "paid = " + jdbc.queryForObject("SELECT paid FROM fee WHERE id = 1", Boolean.class)
                + ", payments = "
                + jdbc.queryForObject("SELECT COUNT(*) FROM payment WHERE fee_id = 1", Integer.class);
    }

    /** Reads the same fee through a connection of its own, which is not the one of the transaction. */
    private static boolean paidForAnotherConnection(AnnotationConfigApplicationContext context) throws Exception {
        try (Connection another = context.getBean(DataSource.class).getConnection();
                ResultSet row = another.createStatement().executeQuery("SELECT paid FROM fee WHERE id = 1")) {
            row.next();
            return row.getBoolean(1);
        }
    }

    private static String kindOf(Object bean) {
        if (AopUtils.isCglibProxy(bean)) {
            return "CGLIB proxy";
        }
        return AopUtils.isAopProxy(bean) ? "JDK dynamic proxy" : "no proxy";
    }
}
