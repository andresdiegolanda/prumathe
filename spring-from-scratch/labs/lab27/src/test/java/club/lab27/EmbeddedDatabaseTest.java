package club.lab27;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabase;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

/** A database that is born with its scripts and disappears when it is shut down. */
class EmbeddedDatabaseTest {

    /** Two databases, one after the other, made from the same scripts. */
    @Test
    @Order(1)
    void bornFromScripts() {
        EmbeddedDatabaseBuilder builder = new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .addScript("schema.sql")
                .addScript("two-members.sql");

        EmbeddedDatabase first = builder.build();
        MemberRepository members = new MemberRepository(new JdbcTemplate(first));
        members.add(11, "Zoe");
        List<String> before = members.names();
        first.shutdown();

        EmbeddedDatabase second = builder.build();
        List<String> after = new MemberRepository(new JdbcTemplate(second)).names();
        second.shutdown();

        System.out.println("First database:  " + before);
        System.out.println("Second database: " + after);

        assertEquals(List.of("Ana", "Bruno", "Zoe"), before);
        assertEquals(List.of("Ana", "Bruno"), after);
    }
}
