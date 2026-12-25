package club.lab07;

import javax.sql.DataSource;

/** Keeps the members in the database that it was given. It does not know which one it is. */
public class MemberRepository {

    private final DataSource dataSource;

    public MemberRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    DataSource dataSource() {
        return dataSource;
    }
}
