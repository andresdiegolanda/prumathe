package club.lab27;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabase;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;
import org.springframework.jdbc.datasource.init.ScriptStatementFailedException;

/** Two databases alive at once, as when two contexts are kept in the cache. */
class UniqueNamesTest {

    /** With the same name the second one is the first one, and its tables are already there. */
    @Test
    @Order(6)
    void twoAtOnce() {
        EmbeddedDatabase first = club().build();
        Exception error = assertThrows(ScriptStatementFailedException.class, () -> club().build());
        System.out.println("Same name: " + error.getClass().getSimpleName());
        first.shutdown();

        EmbeddedDatabase one = club().generateUniqueName(true).build();
        EmbeddedDatabase other = club().generateUniqueName(true).build();
        new MemberRepository(new JdbcTemplate(one)).add(11, "Zoe");
        List<String> inOne = new MemberRepository(new JdbcTemplate(one)).names();
        List<String> inOther = new MemberRepository(new JdbcTemplate(other)).names();
        System.out.println("Unique names: " + inOne + " and " + inOther);
        one.shutdown();
        other.shutdown();

        assertEquals(List.of("Zoe"), inOne);
        assertEquals(List.of(), inOther);
    }

    private static EmbeddedDatabaseBuilder club() {
        return new EmbeddedDatabaseBuilder().setType(EmbeddedDatabaseType.H2).addScript("schema.sql");
    }
}
