package club.lab38;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.framework.AopProxyUtils;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.annotation.ComponentScan.Filter;
import org.springframework.context.annotation.FilterType;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.data.jpa.repository.support.SimpleJpaRepository;
import org.springframework.data.repository.Repository;

class DataRepositoriesTest {

    /** Four operations on a table, and not one of them is written in the club. */
    @Test
    @Order(1)
    void inherited() {
        try (var context = start(ClubApplication.class)) {
            FeeRepository fees = context.getBean(FeeRepository.class);

            Fee saved = fees.save(new Fee(1, 50, false));
            System.out.println("Saved with id: " + saved.getId());
            System.out.println("Found: " + fees.findById(1L).orElseThrow());
            System.out.println("How many: " + fees.count());

            assertEquals(1L, saved.getId());
            assertEquals("fee 1: 50", fees.findById(1L).orElseThrow().toString());
            assertEquals(1, fees.count());

            fees.deleteById(1L);
            System.out.println("After deleting it: " + fees.count());

            assertEquals(0, fees.count());
        }
    }

    /** What the container gives when you ask for the interface, and what is behind it. */
    @Test
    @Order(2)
    void realClass() {
        try (var context = start(ClubApplication.class)) {
            FeeRepository fees = context.getBean(FeeRepository.class);
            Object behind = AopProxyUtils.getSingletonTarget(fees);

            System.out.println("Bean name: " + context.getBeanNamesForType(FeeRepository.class)[0]);
            System.out.println("Is it a JDK dynamic proxy? " + AopUtils.isJdkDynamicProxy(fees));
            System.out.println("Behind it: " + behind.getClass().getSimpleName());
            System.out.println("Is that one a FeeRepository? " + (behind instanceof FeeRepository));

            assertSame(fees, context.getBean("feeRepository"));
            assertTrue(AopUtils.isJdkDynamicProxy(fees));
            assertSame(SimpleJpaRepository.class, behind.getClass());
            assertFalse(behind instanceof FeeRepository);
        }
    }

    /** Three names, the where that comes out of each one, and what it finds. */
    @Test
    @Order(3)
    void byName() {
        try (var context = start(ClubApplication.class)) {
            FeeRepository fees = withFourFees(context);

            List<Fee> ofAna = fees.findByMemberId(1);
            show("findByMemberId", ofAna);
            assertEquals("[fee 1: 50, fee 2: 30]", ofAna.toString());
            assertEquals("where fee0_.member_id=?", SqlLog.lastWhere());

            List<Fee> unpaid = fees.findByMemberIdAndPaidFalse(2);
            show("findByMemberIdAndPaidFalse", unpaid);
            assertEquals("[fee 3: 50]", unpaid.toString());
            assertEquals("where fee0_.member_id=? and fee0_.paid=0", SqlLog.lastWhere());

            List<Fee> under50 = fees.findByAmountLessThanOrderByAmountDesc(50);
            show("findByAmountLessThanOrderByAmountDesc", under50);
            assertEquals("[fee 4: 40, fee 2: 30]", under50.toString());
            assertEquals("where fee0_.amount<? order by fee0_.amount desc", SqlLog.lastWhere());
        }
    }

    /** The query comes from the annotation; the name of the method is not read. */
    @Test
    @Order(4)
    void written() {
        try (var context = start(ClubApplication.class)) {
            FeeRepository fees = withFourFees(context);

            List<Long> debtors = fees.debtorsOver(50);

            show("debtorsOver", debtors);

            assertEquals(List.of(1L), debtors);
            assertEquals("where fee0_.paid=0 group by fee0_.member_id having sum(fee0_.amount)>?", SqlLog.lastWhere());
        }
    }

    /** Fee has no "membreId": the context does not start, and nobody has called the method yet. */
    @Test
    @Order(5)
    void wrongName() {
        String cause = whyItFailed(WrongNameClub.class);

        System.out.println("Cause: " + cause);

        assertEquals("No property membreId found for type Fee! Did you mean 'memberId'?", cause);
    }

    /** The same mistake inside a query that you wrote: the context does not start either. */
    @Test
    @Order(5)
    void wrongQuery() {
        String cause = whyItFailed(WrongQueryClub.class);

        System.out.println("Cause: " + cause);

        assertTrue(cause.startsWith("could not resolve property: membreId of: club.lab38.Fee"), cause);
    }

    /** Two fees at a time, from the cheapest one. The page also knows how many there are in total. */
    @Test
    @Order(6)
    void pages() {
        try (var context = start(ClubApplication.class)) {
            FeeRepository fees = withFourFees(context);

            Page<Fee> first = fees.findAll(PageRequest.of(0, 2, Sort.by("amount")));

            System.out.println("First page: " + first.getContent());
            System.out.println("Fees in total: " + first.getTotalElements());
            System.out.println("Pages: " + first.getTotalPages());

            assertEquals("[fee 2: 30, fee 4: 40]", first.getContent().toString());
            assertEquals(4, first.getTotalElements());
            assertEquals(2, first.getTotalPages());
        }
    }

    /** Another repository of the same fees, which extends Repository: it only has its own method. */
    @Test
    @Order(7)
    void onlyReads() {
        try (var context = start(ClubApplication.class)) {
            withFourFees(context);
            FeeReader reader = context.getBean(FeeReader.class);
            List<Fee> all = reader.findAll();

            System.out.println("It reads: " + all);
            System.out.println("Methods of FeeReader: " + FeeReader.class.getMethods().length);
            System.out.println("Does FeeReader have save? " + hasSave(FeeReader.class));
            System.out.println("Does FeeRepository have save? " + hasSave(FeeRepository.class));

            assertEquals("[fee 1: 50, fee 2: 30, fee 3: 50, fee 4: 40]", all.toString());
            assertEquals(1, FeeReader.class.getMethods().length);
            assertFalse(hasSave(FeeReader.class));
            assertTrue(hasSave(FeeRepository.class));
        }
    }

    interface WrongNameRepository extends Repository<Fee, Long> {

        List<Fee> findByMembreId(long memberId);
    }

    interface WrongQueryRepository extends Repository<Fee, Long> {

        @Query("select f from Fee f where f.membreId = ?1")
        List<Fee> feesOf(long memberId);
    }

    /** A club whose only repository is the one with the wrong name. */
    @EnableAutoConfiguration
    @EnableJpaRepositories(considerNestedRepositories = true,
            includeFilters = @Filter(type = FilterType.ASSIGNABLE_TYPE, classes = WrongNameRepository.class))
    static class WrongNameClub {
    }

    /** And another one, whose only repository is the one with the wrong query. */
    @EnableAutoConfiguration
    @EnableJpaRepositories(considerNestedRepositories = true,
            includeFilters = @Filter(type = FilterType.ASSIGNABLE_TYPE, classes = WrongQueryRepository.class))
    static class WrongQueryClub {
    }

    /** Starts the application, with SqlLog looking at each statement. The database is new each time. */
    private static ConfigurableApplicationContext start(Class<?> application) {
        return SpringApplication.run(application,
                "--spring.jpa.properties.hibernate.session_factory.statement_inspector=club.lab38.SqlLog");
    }

    /** Starts an application that cannot start, and returns the message at the bottom of the exception. */
    private static String whyItFailed(Class<?> application) {
        BeanCreationException failure = assertThrows(BeanCreationException.class, () -> start(application));
        return NestedExceptionUtils.getMostSpecificCause(failure).getMessage();
    }

    /** The three fees of the club, not paid yet, and one more that this lab adds: Bruno already paid it. */
    private static FeeRepository withFourFees(ConfigurableApplicationContext context) {
        FeeRepository fees = context.getBean(FeeRepository.class);
        fees.saveAll(List.of(
                new Fee(1, 50, false),
                new Fee(1, 30, false),
                new Fee(2, 50, false),
                new Fee(2, 40, true)));
        return fees;
    }

    /** What a method found, and the where of the SQL that it ran. */
    private static void show(String method, List<?> found) {
        System.out.println(method + ": " + found);
        System.out.println("  " + SqlLog.lastWhere());
    }

    private static boolean hasSave(Class<?> repository) {
        return Arrays.stream(repository.getMethods()).anyMatch(method -> method.getName().equals("save"));
    }
}
