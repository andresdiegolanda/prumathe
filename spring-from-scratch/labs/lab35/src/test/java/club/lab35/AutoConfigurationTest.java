package club.lab35;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import club.lab35.app.ClubApplication;
import club.lab35.receipts.Locker;
import club.lab35.receipts.LockerAutoConfiguration;
import club.lab35.receipts.Payment;
import club.lab35.receipts.ReceiptAutoConfiguration;
import club.lab35.receipts.ReceiptPrinter;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.aop.AopAutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionEvaluationReport;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.transaction.TransactionAutoConfiguration;
import org.springframework.boot.test.context.FilteredClassLoader;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.core.io.support.SpringFactoriesLoader;
import org.springframework.jdbc.core.JdbcTemplate;

class AutoConfigurationTest {

    /** The names in the spring.factories files, and how many of those classes entered this context. */
    @Test
    @Order(1)
    void listOfCandidates() {
        try (var context = SpringApplication.run(ClubApplication.class)) {
            List<String> names = SpringFactoriesLoader.loadFactoryNames(EnableAutoConfiguration.class, null);
            long ofBoot = names.stream().filter(name -> name.startsWith("org.springframework.boot.")).count();
            long applied = names.stream().filter(context::containsBean).count(); // its bean has the name of the class

            System.out.println("In the list: " + names.size());
            System.out.println("Of Boot: " + ofBoot);
            System.out.println("Applied here: " + applied);

            assertEquals(132, names.size());
            assertEquals(131, ofBoot);
            assertEquals(15, applied);
        }
    }

    /** Three entries of the conditions report, asked to the container and not to the log. */
    @Test
    @Order(2)
    void readReport() {
        try (var context = SpringApplication.run(ClubApplication.class)) {
            ConditionEvaluationReport report = ConditionEvaluationReport.get(context.getBeanFactory());
            List<String> servlet = entry(report,
                    "org.springframework.boot.autoconfigure.web.servlet.DispatcherServletAutoConfiguration");
            List<String> aop = entry(report, AopAutoConfiguration.class.getName());
            List<String> transactions = entry(report, TRANSACTIONS);

            servlet.forEach(System.out::println);
            aop.forEach(System.out::println);
            transactions.forEach(System.out::println);

            assertEquals(List.of(
                    "DispatcherServletAutoConfiguration: false",
                    "  @ConditionalOnClass did not find required class 'DispatcherServlet'"), servlet);
            assertEquals(List.of(
                    "AopAutoConfiguration: true",
                    "  @ConditionalOnProperty (spring.aop.auto=true) matched"), aop);
            assertEquals("EnableTransactionManagementConfiguration: true", transactions.get(0));
            assertTrue(transactions.get(1).startsWith("  @ConditionalOnBean (types: TransactionManager;"));
            assertTrue(transactions.get(2).startsWith("  @ConditionalOnMissingBean"));
        }
    }

    /** The same application, with the H2 library hidden: as if it were not in the pom.xml. */
    @Test
    @Order(3)
    void withoutDatabase() {
        var resources = new DefaultResourceLoader(new FilteredClassLoader("org.h2"));
        try (var context = new SpringApplication(resources, ClubApplication.class).run()) {
            var report = ConditionEvaluationReport.get(context.getBeanFactory());
            String whole = entry(report, DataSourceAutoConfiguration.class.getName()).get(0);
            List<String> inside = entry(report, EMBEDDED);

            System.out.println(whole);
            System.out.println(inside.get(0));
            System.out.println(inside.get(1));
            DATABASE_BEANS.forEach(bean -> System.out.println(bean + ": " + declaredBy(context, bean)));

            assertEquals("DataSourceAutoConfiguration: true", whole);
            assertEquals("EmbeddedDatabaseConfiguration: false", inside.get(0));
            assertEquals("  EmbeddedDataSource did not find embedded database", inside.get(1));
            DATABASE_BEANS.forEach(bean -> assertFalse(context.containsBean(bean)));
        }
    }

    /** With H2 among the libraries. The club wrote not one line about a database. */
    @Test
    @Order(4)
    void withDatabase() {
        try (var context = SpringApplication.run(ClubApplication.class)) {
            var report = ConditionEvaluationReport.get(context.getBeanFactory());
            String whole = entry(report, DataSourceAutoConfiguration.class.getName()).get(0);
            List<String> inside = entry(report, EMBEDDED);

            System.out.println(whole);
            System.out.println(inside.get(0));
            System.out.println(inside.get(1));
            DATABASE_BEANS.forEach(bean -> System.out.println(bean + ": " + declaredBy(context, bean)));

            assertEquals("DataSourceAutoConfiguration: true", whole);
            assertEquals("EmbeddedDatabaseConfiguration: true", inside.get(0));
            assertEquals("  EmbeddedDataSource found embedded database H2", inside.get(1));
            assertEquals("EmbeddedDataSourceConfiguration", declaredBy(context, "dataSource"));
            assertEquals("JdbcTemplateConfiguration", declaredBy(context, "jdbcTemplate"));
            assertEquals("DataSourceTransactionManagerAutoConfiguration", declaredBy(context, "transactionManager"));

            Integer total = context.getBean(JdbcTemplate.class).queryForObject("select 3 * 20", Integer.class);
            System.out.println("Three fees of 20: " + total);

            assertEquals(60, total);
        }
    }

    /** The club declares no ReceiptPrinter: the library offers one. */
    @Test
    @Order(5)
    void ownAutoConfiguration() {
        try (var context = SpringApplication.run(ClubApplication.class)) {
            String receipt = context.getBean(ReceiptPrinter.class).print(new Payment("Ana", 20));

            System.out.println(receipt);
            System.out.println("Declared by: " + declaredBy(context, "receiptPrinter"));

            assertEquals("Ana paid 20 EUR. Thank you.", receipt);
            assertEquals("ReceiptAutoConfiguration", declaredBy(context, "receiptPrinter"));
        }
    }

    /** The same application with club.receipts.enabled=false. */
    @Test
    void switchedOff() {
        try (var context = SpringApplication.run(ClubApplication.class, "--club.receipts.enabled=false")) {
            var report = ConditionEvaluationReport.get(context.getBeanFactory());
            List<String> receipts = entry(report, ReceiptAutoConfiguration.class.getName());
            int printers = context.getBeanNamesForType(ReceiptPrinter.class).length;

            receipts.forEach(System.out::println);
            System.out.println("Printers in the context: " + printers);

            assertEquals("ReceiptAutoConfiguration: false", receipts.get(0));
            assertEquals(0, printers);
        }
    }

    /** The club declares its own printer, and the one of the library does not enter. */
    @Test
    @Order(6)
    void ownBeanFirst() {
        try (var context = SpringApplication.run(ClubWithPrinter.class)) {
            var report = ConditionEvaluationReport.get(context.getBeanFactory());
            List<String> method = entry(report, ReceiptAutoConfiguration.class.getName() + "#receiptPrinter");
            String receipt = context.getBean(ReceiptPrinter.class).print(new Payment("Ana", 20));
            int printers = context.getBeanNamesForType(ReceiptPrinter.class).length;

            System.out.println(receipt);
            System.out.println("Printers in the context: " + printers);
            method.forEach(System.out::println);

            assertEquals("Ana paid 20 EUR. See you on the court.", receipt);
            assertEquals(1, printers);
            assertEquals("ReceiptAutoConfiguration#receiptPrinter: false", method.get(0));
            assertTrue(method.get(1).contains("clubPrinter"));
        }
    }

    /** A class that is not in the list is not even evaluated. Imported by its name, it works. */
    @Test
    @Order(7)
    void notInTheList() {
        try (var alone = SpringApplication.run(ClubApplication.class);
                var imported = SpringApplication.run(ClubWithLockers.class)) {
            boolean evaluated = ConditionEvaluationReport.get(alone.getBeanFactory())
                    .getConditionAndOutcomesBySource().keySet().stream().anyMatch(name -> name.contains("Locker"));
            boolean locker = alone.getBeanNamesForType(Locker.class).length > 0;
            boolean withImport = imported.getBeanNamesForType(Locker.class).length > 0;

            System.out.println("Is it in the report? " + evaluated);
            System.out.println("Is there a locker? " + locker);
            System.out.println("And with @Import? " + withImport);

            assertFalse(evaluated);
            assertFalse(locker);
            assertTrue(withImport);
        }
    }

    static final List<String> DATABASE_BEANS = List.of("dataSource", "jdbcTemplate", "transactionManager");

    /** Two classes that live inside an auto-configuration, each one with its own conditions. */
    static final String EMBEDDED = DataSourceAutoConfiguration.class.getName() + "$EmbeddedDatabaseConfiguration";
    static final String TRANSACTIONS =
            TransactionAutoConfiguration.class.getName() + "$EnableTransactionManagementConfiguration";

    /** One entry of the report: whether all was met, and what each condition said, without the packages. */
    static List<String> entry(ConditionEvaluationReport report, String source) {
        var outcomes = report.getConditionAndOutcomesBySource().get(source);
        List<String> lines = new ArrayList<>();
        lines.add(source.replaceAll(".*[.$]", "") + ": " + outcomes.isFullMatch());
        outcomes.forEach(one -> {
            for (String said : one.getOutcome().getMessage().split("; (?=@)")) {
                lines.add("  " + said.replaceAll("(?:[a-z]\\w*\\.)+(?=[A-Z])", ""));
            }
        });
        return lines;
    }

    /** The class whose @Bean method declared this bean, or "not there". */
    static String declaredBy(ConfigurableApplicationContext context, String bean) {
        if (!context.containsBean(bean)) {
            return "not there";
        }
        String factory = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        return factory.substring(factory.lastIndexOf('.') + 1).replaceAll("\\$.*", "");
    }

    /** The application of the club, and a printer of its own. */
    @Configuration
    @Import(ClubApplication.class)
    static class ClubWithPrinter {

        @Bean
        ReceiptPrinter clubPrinter() {
            return new ReceiptPrinter("See you on the court.");
        }
    }

    /** The application of the club, and the class that is missing from the list. */
    @Configuration
    @Import({ClubApplication.class, LockerAutoConfiguration.class})
    static class ClubWithLockers {
    }
}
