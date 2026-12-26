package club.lab26;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import javax.sql.DataSource;

/** Plain JDBC: whoever calls add has to deal with SQLException, or declare it too. */
public class PlainMemberRepository {

    private final DataSource dataSource;

    public PlainMemberRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public void add(int id, String name) throws SQLException {
        try (Connection connection = dataSource.getConnection();
             PreparedStatement insert = connection.prepareStatement("INSERT INTO member (id, name) VALUES (?, ?)")) {
            insert.setInt(1, id);
            insert.setString(2, name);
            insert.executeUpdate();
        }
    }
}
