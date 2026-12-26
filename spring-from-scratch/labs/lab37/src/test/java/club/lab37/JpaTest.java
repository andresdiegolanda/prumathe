package club.lab37;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.TransactionManager;

class JpaTest {

    /** Three beans that the club did not declare, and the class of Boot that declared each one. */
    @Test
    @Order(1)
    void whatBootPutIn() {
        try (var context = start()) {
            String database = declaredBy(context, "dataSource");
            String factory = declaredBy(context, "entityManagerFactory");
            String transactions = declaredBy(context, "transactionManager");

            System.out.println("dataSource: " + database);
            System.out.println("entityManagerFactory: " + factory);
            System.out.println("transactionManager: " + transactions);

            assertEquals("DataSourceConfiguration", database);
            assertEquals("HibernateJpaConfiguration", factory);
            assertEquals("HibernateJpaConfiguration", transactions);
        }
    }

    /** The club saves an object, and JDBC finds a row in the table. */
    @Test
    @Order(2)
    void saveMember() {
        try (var context = start()) {
            MemberRepository members = context.getBean(MemberRepository.class);
            Member ana = new Member("Ana");

            System.out.println("Number before: " + ana.getId());
            assertNull(ana.getId());

            members.save(ana);
            String row = row(context, 1);

            System.out.println("Number after: " + ana.getId());
            System.out.println("Row: " + row);

            assertEquals(1L, ana.getId());
            assertEquals("{ID=1, NAME=Ana}", row);
        }
    }

    /** The way back: from the row to an object. */
    @Test
    @Order(3)
    void findMember() {
        try (var context = start()) {
            MemberRepository members = context.getBean(MemberRepository.class);
            Member ana = new Member("Ana");
            members.save(ana);

            Member found = members.find(1L);
            Member nobody = members.find(99L);

            System.out.println("Member 1: " + found.getFullName());
            System.out.println("The same object that was saved? " + (found == ana));
            System.out.println("Member 99: " + nobody);

            assertEquals("Ana", found.getFullName());
            assertNotSame(ana, found);
            assertNull(nobody);
        }
    }

    /** With spring.jpa.show-sql, Hibernate prints each statement that it sends. */
    @Test
    @Order(4)
    @ExtendWith(OutputCaptureExtension.class)
    void seeTheSql(CapturedOutput output) {
        try (var context = start("--spring.jpa.show-sql=true")) {
            MemberRepository members = context.getBean(MemberRepository.class);
            members.save(new Member("Ana"));
            members.find(1L);

            assertTrue(output.getOut().contains("create table member"));
            assertTrue(output.getOut().contains("insert into member"));
            assertTrue(output.getOut().contains("where member0_.id=?"));
        }
    }

    /** Told not to touch the tables, Hibernate does not create this one, and nobody else does. */
    @Test
    @Order(4)
    void withoutTable() {
        try (var context = start("--spring.jpa.hibernate.ddl-auto=none")) {
            MemberRepository members = context.getBean(MemberRepository.class);

            DataAccessException error = assertThrows(DataAccessException.class, () -> members.save(new Member("Ana")));

            System.out.println("Not saved: " + error.getClass().getSimpleName());
            assertEquals("InvalidDataAccessResourceUsageException", error.getClass().getSimpleName());
        }
    }

    /** Inside a transaction, changing the object is enough: the row changes too. */
    @Test
    @Order(5)
    void renameMember() {
        try (var context = start()) {
            MemberRepository members = context.getBean(MemberRepository.class);
            members.save(new Member("Ana"));

            members.rename(1L, "Ana Paz");
            String row = row(context, 1);

            System.out.println("Row: " + row);
            assertEquals("{ID=1, NAME=Ana Paz}", row);
        }
    }

    /** The same two lines, find and change, with no transaction around them. */
    @Test
    @Order(5)
    void renameOutside() {
        try (var context = start()) {
            MemberRepository members = context.getBean(MemberRepository.class);
            members.save(new Member("Ana"));

            Member ana = members.find(1L);
            ana.setFullName("Ana Paz");
            String row = row(context, 1);

            System.out.println("Object: " + ana.getFullName());
            System.out.println("Row: " + row);
            assertEquals("Ana Paz", ana.getFullName());
            assertEquals("{ID=1, NAME=Ana}", row);
        }
    }

    /** The transaction manager that Boot chose, among the ones that the context could have. */
    @Test
    @Order(6)
    void whichManager() {
        try (var context = start()) {
            int howMany = context.getBeansOfType(TransactionManager.class).size();
            String manager = context.getBean(TransactionManager.class).getClass().getSimpleName();

            System.out.println("Transaction managers: " + howMany);
            System.out.println("Its class: " + manager);

            assertEquals(1, howMany);
            assertEquals("JpaTransactionManager", manager);
        }
    }

    /** Starts the application as its main method does. Each start has a new database. */
    static ConfigurableApplicationContext start(String... args) {
        return SpringApplication.run(ClubApplication.class, args);
    }

    /** The configuration class whose @Bean method declared this bean. */
    static String declaredBy(ConfigurableApplicationContext context, String bean) {
        String factory = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        return factory.substring(factory.lastIndexOf('.') + 1).replaceAll("\\$.*", "");
    }

    /** The row as the database has it, read with JDBC and not with JPA. */
    static String row(ConfigurableApplicationContext context, long id) {
        return context.getBean(JdbcTemplate.class).queryForMap("SELECT * FROM MEMBER WHERE ID = ?", id).toString();
    }
}
