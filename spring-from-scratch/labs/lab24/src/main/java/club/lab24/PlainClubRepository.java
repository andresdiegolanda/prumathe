package club.lab24;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import javax.sql.DataSource;

/** One query with plain JDBC, without Spring. Only two of its lines are about the club. */
public class PlainClubRepository {

    private final DataSource dataSource;

    public PlainClubRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public List<String> memberNames() {
        String sql = "SELECT name FROM member ORDER BY id";
        // What opens inside the parentheses is closed at the end, even after a failure.
        try (Connection connection = dataSource.getConnection();
                PreparedStatement statement = connection.prepareStatement(sql);
                ResultSet rows = statement.executeQuery()) {
            List<String> names = new ArrayList<>();
            while (rows.next()) {
                names.add(rows.getString("name"));
            }
            return names;
        } catch (SQLException e) {
            throw new IllegalStateException("The names could not be read", e);
        }
    }
}
