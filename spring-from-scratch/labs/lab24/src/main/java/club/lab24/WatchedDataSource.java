package club.lab24;

import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Proxy;
import java.sql.Connection;
import java.sql.SQLException;
import javax.sql.DataSource;
import org.springframework.jdbc.datasource.DelegatingDataSource;

/** Stands in front of a DataSource and says when a connection is taken and when it is given back. */
public class WatchedDataSource extends DelegatingDataSource {

    private int taken;
    private int returned;

    public WatchedDataSource(DataSource target) {
        super(target);
    }

    @Override
    public Connection getConnection() throws SQLException {
        Connection real = super.getConnection();
        int number = ++taken;
        System.out.println("connection " + number + ": taken");
        // A JDK dynamic proxy in front of the connection, only to see the call to close().
        return (Connection) Proxy.newProxyInstance(
                Connection.class.getClassLoader(), new Class<?>[] {Connection.class}, (proxy, method, args) -> {
                    if (method.getName().equals("close")) {
                        returned++;
                        System.out.println("connection " + number + ": returned");
                    }
                    try {
                        return method.invoke(real, args);
                    } catch (InvocationTargetException e) {
                        throw e.getCause();
                    }
                });
    }

    public int taken() {
        return taken;
    }

    public int returned() {
        return returned;
    }
}
