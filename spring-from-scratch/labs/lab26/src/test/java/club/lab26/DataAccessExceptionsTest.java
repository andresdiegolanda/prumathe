package club.lab26;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.SQLException;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.dao.IncorrectResultSizeDataAccessException;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.jdbc.support.SQLErrorCodeSQLExceptionTranslator;

class DataAccessExceptionsTest {

    private AnnotationConfigApplicationContext context;
    private MemberRepository members;

    @BeforeEach
    void start() {
        context = new AnnotationConfigApplicationContext(ClubConfig.class);
        members = context.getBean(MemberRepository.class);
    }

    @AfterEach
    void stop() {
        context.close();
    }

    /** JDBC by hand. Number 1 is already Ana's, and what arrives is a SQLException with a code. */
    @Test
    @Order(1)
    void plainJdbc() {
        PlainMemberRepository plain = context.getBean(PlainMemberRepository.class);

        SQLException e = assertThrows(SQLException.class, () -> plain.add(1, "Carla"));

        System.out.println("Error code: " + e.getErrorCode());
        System.out.println("Is it unchecked? " + isUnchecked(e));
        assertEquals(23505, e.getErrorCode());
        assertFalse(isUnchecked(e));
    }

    /** The same INSERT, with JdbcTemplate. */
    @Test
    @Order(2)
    void duplicateKey() {
        DuplicateKeyException e = assertThrows(DuplicateKeyException.class, () -> members.add(1, "Carla"));
        SQLException cause = (SQLException) e.getCause();

        System.out.println("Caught: " + name(e));
        System.out.println("Is it unchecked? " + isUnchecked(e));
        System.out.println("Error code of its cause: " + cause.getErrorCode());
        assertEquals("DuplicateKeyException", name(e));
        assertTrue(isUnchecked(e));
        assertEquals(23505, cause.getErrorCode());
    }

    /** The SQL names a table that does not exist. */
    @Test
    @Order(3)
    void missingTable() {
        BadSqlGrammarException e = assertThrows(BadSqlGrammarException.class, () -> members.count());

        System.out.println("Caught: " + name(e));
        System.out.println("SQL: " + e.getSql());
        System.out.println("Error code of its cause: " + e.getSQLException().getErrorCode());
        assertEquals("BadSqlGrammarException", name(e));
        assertEquals("SELECT COUNT(*) FROM MEMBERS", e.getSql());
        assertEquals(42102, e.getSQLException().getErrorCode());
    }

    /** queryForObject wants one row. Two members are called Ana. */
    @Test
    @Order(4)
    void twoRows() {
        IncorrectResultSizeDataAccessException e =
                assertThrows(IncorrectResultSizeDataAccessException.class, () -> members.idOf("Ana"));

        System.out.println("Caught: " + name(e));
        System.out.println("Expected rows: " + e.getExpectedSize() + ", actual rows: " + e.getActualSize());
        System.out.println("Its cause: " + e.getCause());
        assertEquals("IncorrectResultSizeDataAccessException", name(e));
        assertEquals(1, e.getExpectedSize());
        assertEquals(2, e.getActualSize());
        assertNull(e.getCause());
    }

    /** The same method, with a name that nobody has. */
    @Test
    void noRows() {
        IncorrectResultSizeDataAccessException e =
                assertThrows(IncorrectResultSizeDataAccessException.class, () -> members.idOf("Zoe"));

        System.out.println("Caught: " + name(e));
        System.out.println("Expected rows: " + e.getExpectedSize() + ", actual rows: " + e.getActualSize());
        assertEquals(EmptyResultDataAccessException.class, e.getClass());
        assertEquals(1, e.getExpectedSize());
        assertEquals(0, e.getActualSize());
    }

    /** Three different errors, and one catch for all of them: the parent class. */
    @Test
    @Order(5)
    void catchTheParent() {
        var repeated = assertThrows(DataIntegrityViolationException.class, () -> members.add(1, "Carla"));
        var noName = assertThrows(DataIntegrityViolationException.class, () -> members.add(4, null));
        var noMember = assertThrows(DataIntegrityViolationException.class, () -> members.addFee(1, 99, 500));

        System.out.println("Repeated number: " + name(repeated));
        System.out.println("No name: " + name(noName));
        System.out.println("Fee of nobody: " + name(noMember));
        assertEquals("DuplicateKeyException", name(repeated));
        assertEquals("DataIntegrityViolationException", name(noName));
        assertEquals("DataIntegrityViolationException", name(noMember));
        for (Exception e : new Exception[] {repeated, noName, noMember}) {
            assertTrue(e instanceof DataAccessException);
        }
    }

    /** The desk answers two problems, each one with its own catch. */
    @Test
    @Order(6)
    void deskAnswers() {
        MemberDesk desk = context.getBean(MemberDesk.class);

        String carla = desk.register(4, "Carla");
        String repeated = desk.register(1, "Diego");
        String noName = desk.register(5, null);

        System.out.println(carla);
        System.out.println(repeated);
        System.out.println(noName);
        assertEquals("Welcome, Carla", carla);
        assertEquals("Number 1 is taken", repeated);
        assertEquals("Some data is missing or wrong", noName);
    }

    /** The translator alone, with no database: each one has its own code for a repeated key. */
    @Test
    @Order(7)
    void otherDatabases() {
        String h2 = translate("H2", 23505);
        String mySql = translate("MySQL", 1062);
        String oracle = translate("Oracle", 1);
        String mixed = translate("H2", 1062);

        System.out.println("H2 23505: " + h2);
        System.out.println("MySQL 1062: " + mySql);
        System.out.println("Oracle 1: " + oracle);
        System.out.println("H2 1062: " + mixed);
        assertEquals("DuplicateKeyException", h2);
        assertEquals("DuplicateKeyException", mySql);
        assertEquals("DuplicateKeyException", oracle);
        assertEquals("none", mixed);
    }

    private static String translate(String database, int code) {
        var translator = new SQLErrorCodeSQLExceptionTranslator(database);
        DataAccessException e = translator.translate("adding a member", null, new SQLException("refused", null, code));
        return e == null ? "none" : name(e);
    }

    /** Java lets an unchecked exception go up without declaring it. */
    private static boolean isUnchecked(Exception e) {
        return e instanceof RuntimeException;
    }

    private static String name(Exception e) {
        return e.getClass().getSimpleName();
    }
}
