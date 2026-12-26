package club.lab25;

import java.sql.ResultSet;
import java.sql.SQLException;
import org.springframework.jdbc.core.RowMapper;

/** One row in, one Fee out. JdbcTemplate calls it once for each row. */
public class FeeRowMapper implements RowMapper<Fee> {

    @Override
    public Fee mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Fee(rs.getInt("id"), rs.getString("member"), rs.getInt("amount"));
    }
}
