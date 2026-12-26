package club.lab38;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.resource.jdbc.spi.StatementInspector;

/** Hibernate passes each SQL statement through here before running it. The experiments read the last one. */
public class SqlLog implements StatementInspector {

    static final List<String> STATEMENTS = new ArrayList<>();

    @Override
    public String inspect(String sql) {
        STATEMENTS.add(sql);
        return sql;
    }

    /** The last statement, from its "where" on. */
    static String lastWhere() {
        String sql = STATEMENTS.get(STATEMENTS.size() - 1);
        return sql.substring(sql.indexOf("where "));
    }
}
