package club.lab25;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.jdbc.core.ResultSetExtractor;

/** The whole result in, one Map out. JdbcTemplate calls it once, so the loop is written here. */
public class TotalByMember implements ResultSetExtractor<Map<String, Integer>> {

    @Override
    public Map<String, Integer> extractData(ResultSet rs) throws SQLException {
        Map<String, Integer> total = new TreeMap<>();
        while (rs.next()) {
            total.merge(rs.getString("member"), rs.getInt("amount"), Integer::sum);
        }
        return total;
    }
}
