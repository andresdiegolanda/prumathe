package club.lab25;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
class CallbacksTest {

    @Autowired
    FeeRepository fees;

    @Autowired
    JdbcTemplate jdbc;

    /** RowMapper: three rows, a list of three objects. */
    @Test
    @Order(1)
    void oneObjectPerRow() {
        List<Fee> all = fees.findAll();

        all.forEach(System.out::println);
        System.out.println("Objects: " + all.size());

        assertEquals(List.of(new Fee(1, "Ana", 30), new Fee(2, "Ana", 20), new Fee(3, "Bruno", 30)), all);
    }

    /** The same RowMapper, for a query that brings only one row. */
    @Test
    @Order(2)
    void sameMapperOneRow() {
        Fee fee = jdbc.queryForObject("select id, member, amount from FEE where id = ?", new FeeRowMapper(), 3);

        System.out.println(fee);

        assertEquals(new Fee(3, "Bruno", 30), fee);
    }

    /** A RowMapper written as a lambda. Its second parameter is the number of the row. */
    @Test
    @Order(3)
    void lambdaMapper() {
        List<String> lines = jdbc.query(FeeRepository.ALL,
                (rs, rowNum) -> "row " + rowNum + ": " + rs.getString("member"));

        lines.forEach(System.out::println);

        assertEquals(List.of("row 0: Ana", "row 1: Ana", "row 2: Bruno"), lines);
    }

    /** ResultSetExtractor: three rows, one object. */
    @Test
    @Order(4)
    void oneForTheWholeResult() {
        Map<String, Integer> total = fees.totalByMember();

        System.out.println(total);

        assertEquals(Map.of("Ana", 50, "Bruno", 30), total);
    }

    /** RowCallbackHandler: each row is written, and query returns nothing. */
    @Test
    @Order(5)
    void nothingComesBack() {
        fees.export(System.out);

        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        fees.export(new PrintStream(copy));
        assertEquals(List.of("1;Ana;30", "2;Ana;20", "3;Bruno;30"), copy.toString().lines().toList());
    }

    /** A RowCallbackHandler that calls next(), which is not its job. */
    @Test
    @Order(6)
    void extraNext() {
        List<Integer> seen = new ArrayList<>();
        jdbc.query(FeeRepository.ALL, rs -> {
            while (rs.next()) {
                seen.add(rs.getInt("id"));
            }
        });

        System.out.println("Fees seen: " + seen);

        assertEquals(List.of(2, 3), seen);
    }

    /** The same SELECT, and how many times JdbcTemplate calls each callback. */
    @Test
    @Order(7)
    void howManyCalls() {
        AtomicInteger mapper = new AtomicInteger();
        AtomicInteger extractor = new AtomicInteger();
        AtomicInteger handler = new AtomicInteger();

        jdbc.query(FeeRepository.ALL, (rs, rowNum) -> mapper.incrementAndGet());
        jdbc.query(FeeRepository.ALL, rs -> {
            return extractor.incrementAndGet();
        });
        jdbc.query(FeeRepository.ALL, rs -> {
            handler.incrementAndGet();
        });

        System.out.println("RowMapper: " + mapper);
        System.out.println("ResultSetExtractor: " + extractor);
        System.out.println("RowCallbackHandler: " + handler);

        assertEquals(3, mapper.get());
        assertEquals(1, extractor.get());
        assertEquals(3, handler.get());
    }

    /** An extractor that moves to the next row only once. */
    @Test
    void ifInsteadOfWhile() {
        Map<String, Integer> total = jdbc.query(FeeRepository.ALL, rs -> {
            if (rs.next()) {
                return Map.of(rs.getString("member"), rs.getInt("amount"));
            }
            return Map.of();
        });

        System.out.println(total);

        assertEquals(Map.of("Ana", 30), total);
    }
}
