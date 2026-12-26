package club.lab36;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.zaxxer.hikari.HikariDataSource;
import java.sql.Connection;
import java.sql.SQLException;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionEvaluationReport;
import org.springframework.boot.autoconfigure.condition.ConditionEvaluationReport.ConditionAndOutcome;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.test.context.FilteredClassLoader;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.util.ClassUtils;

class OverrideBootTest {

    static final String CLUB_URL = "--spring.datasource.url=jdbc:h2:mem:club";
    static final String THREE_CONNECTIONS = "--spring.datasource.hikari.maximum-pool-size=3";

    /** Nobody says anything about the database: Boot decides all of it. */
    @Test
    @Order(1)
    void bootDecides() throws SQLException {
        try (var context = start(ClubApplication.class)) {
            DataSource dataSource = context.getBean(DataSource.class);
            urlOf(dataSource); // the pool settles its numbers with the first connection
            int most = ((HikariDataSource) dataSource).getMaximumPoolSize();

            System.out.println("DataSource: " + dataSource.getClass().getSimpleName());
            System.out.println("Declared by: " + declaredBy(context, DataSource.class));
            System.out.println("Connections at most: " + most);

            assertEquals("DataSourceConfiguration", declaredBy(context, DataSource.class));
            assertEquals(10, most);
        }
    }

    /** Lever 1, two properties: the same bean from Boot, with other values. */
    @Test
    @Order(2)
    void withProperties() throws SQLException {
        try (var context = start(ClubApplication.class, CLUB_URL, THREE_CONNECTIONS)) {
            DataSource dataSource = context.getBean(DataSource.class);
            String url = urlOf(dataSource);
            int most = ((HikariDataSource) dataSource).getMaximumPoolSize();

            System.out.println("DataSource: " + dataSource.getClass().getSimpleName());
            System.out.println("Declared by: " + declaredBy(context, DataSource.class));
            System.out.println("Database: " + url);
            System.out.println("Connections at most: " + most);

            assertEquals("DataSourceConfiguration", declaredBy(context, DataSource.class));
            assertEquals("jdbc:h2:mem:club", url);
            assertEquals(3, most);
        }
    }

    /** One letter is missing in the name of the property: Boot does not complain, and nothing changes. */
    @Test
    @Order(2)
    void misspelledProperty() throws SQLException {
        try (var context = start(ClubApplication.class, CLUB_URL, "--spring.datasource.hikari.maximum-pol-size=3")) {
            DataSource dataSource = context.getBean(DataSource.class);
            String url = urlOf(dataSource);
            int most = ((HikariDataSource) dataSource).getMaximumPoolSize();

            System.out.println("Database: " + url);
            System.out.println("Connections at most: " + most);

            assertEquals("jdbc:h2:mem:club", url);
            assertEquals(10, most);
        }
    }

    /** Lever 2, a bean of the club: the one from Boot backs away. The two properties are still there. */
    @Test
    @Order(3)
    void ownBean() throws SQLException {
        try (var context = start(ClubApplication.class, "--spring.profiles.active=own", CLUB_URL, THREE_CONNECTIONS)) {
            DataSource dataSource = context.getBean(DataSource.class);
            String url = urlOf(dataSource);
            String reason = whyNoPool(context);
            JdbcTemplate template = context.getBean(JdbcTemplate.class);

            System.out.println("DataSource: " + dataSource.getClass().getSimpleName());
            System.out.println("Declared by: " + declaredBy(context, DataSource.class));
            System.out.println("Database: " + url);
            System.out.println("Why Boot did not declare its own: " + reason);
            System.out.println("Does the JdbcTemplate from Boot use it? " + (template.getDataSource() == dataSource));

            assertEquals("OwnDataSourceConfig", declaredBy(context, DataSource.class));
            assertEquals("jdbc:h2:mem:own", url);
            assertEquals("found beans of type 'javax.sql.DataSource' clubDataSource", reason);
            assertEquals("JdbcTemplateConfiguration", declaredBy(context, JdbcTemplate.class));
            assertSame(dataSource, template.getDataSource());
        }
    }

    /** Lever 3, an exclusion: that auto-configuration does not take part, and nobody replaces it. */
    @Test
    @Order(4)
    void excluded() {
        try (var context = start(ClubApplication.class,
                "--spring.autoconfigure.exclude=org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration")) {
            showWhatIsLeft(context);

            assertFalse(isThere(context, DataSource.class));
            assertFalse(isThere(context, JdbcTemplate.class));
        }
    }

    /** A name that no class has: Boot does not complain, and nothing is taken out. */
    @Test
    @Order(4)
    void misspelledExclusion() {
        try (var context = start(ClubApplication.class,
                "--spring.autoconfigure.exclude=org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfig")) {
            showWhatIsLeft(context);

            assertTrue(isThere(context, DataSource.class));
            assertTrue(isThere(context, JdbcTemplate.class));
        }
    }

    /** The same exclusion, written in the annotation. */
    @Test
    @Order(5)
    void excludedInCode() {
        try (var context = start(WithoutDataSource.class)) {
            showWhatIsLeft(context);

            assertFalse(isThere(context, DataSource.class));
            assertFalse(isThere(context, JdbcTemplate.class));
        }
    }

    // @SpringBootApplication has this same attribute.
    @EnableAutoConfiguration(exclude = DataSourceAutoConfiguration.class)
    static class WithoutDataSource {
    }

    /** A class that exists and is not an auto-configuration: here Boot does complain, and nothing starts. */
    @Test
    @Order(5)
    void notAnAutoConfiguration() {
        var inCode = assertThrows(IllegalStateException.class, () -> start(ExcludesAnotherClass.class));
        var inProperty = assertThrows(IllegalStateException.class, () -> start(ClubApplication.class,
                "--spring.autoconfigure.exclude=club.lab36.OwnDataSourceConfig"));

        inCode.getMessage().strip().lines().forEach(line -> System.out.println(line.strip()));
        System.out.println("The same with the property? " + inCode.getMessage().equals(inProperty.getMessage()));

        assertTrue(inCode.getMessage().contains("could not be excluded because they are not auto-configuration classes"));
        assertEquals(inCode.getMessage(), inProperty.getMessage());
    }

    @EnableAutoConfiguration(exclude = OwnDataSourceConfig.class)
    static class ExcludesAnotherClass {
    }

    /** Lever 4, a dependency: pom.xml brings Tomcat and Jetty. Which one stays? */
    @Test
    @Order(6)
    void whichServer() {
        try (var context = startWeb(getClass().getClassLoader())) {
            String server = context.getWebServer().getClass().getSimpleName();

            System.out.println("Server: " + server);

            assertEquals("TomcatWebServer", server);
        }
    }

    /** The classes of Tomcat hidden from the application, as if pom.xml did not bring them. */
    @Test
    @Order(6)
    void withoutTomcat() {
        try (var context = startWeb(new FilteredClassLoader("org.apache.catalina"))) {
            String server = context.getWebServer().getClass().getSimpleName();

            System.out.println("Server: " + server);

            assertEquals("JettyWebServer", server);
        }
    }

    /** Starts the application without a server, which the experiments of the database do not need. */
    static ConfigurableApplicationContext start(Class<?> application, String... args) {
        return new SpringApplicationBuilder(application).web(WebApplicationType.NONE).run(args);
    }

    /** Starts the application with its server, on any free port. It sees the classes of that class loader. */
    static ServletWebServerApplicationContext startWeb(ClassLoader classes) {
        return (ServletWebServerApplicationContext) new SpringApplicationBuilder(ClubApplication.class)
                .resourceLoader(new DefaultResourceLoader(classes))
                .run("--server.port=0");
    }

    static void showWhatIsLeft(ConfigurableApplicationContext context) {
        boolean library = ClassUtils.isPresent("org.h2.Driver", null);

        System.out.println("Is there a DataSource? " + isThere(context, DataSource.class));
        System.out.println("Is there a JdbcTemplate? " + isThere(context, JdbcTemplate.class));
        System.out.println("Is H2 still among the libraries? " + library);

        assertTrue(library);
    }

    static boolean isThere(ConfigurableApplicationContext context, Class<?> type) {
        return context.getBeanNamesForType(type).length > 0;
    }

    /** The configuration class whose @Bean method declared the only bean of this type. */
    static String declaredBy(ConfigurableApplicationContext context, Class<?> type) {
        String bean = context.getBeanNamesForType(type)[0];
        String factory = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        String name = context.getType(factory).getName();
        return name.substring(name.lastIndexOf('.') + 1).replaceAll("\\$.*", "");
    }

    /** What the conditions report says about the pool that Boot would have declared. */
    static String whyNoPool(ConfigurableApplicationContext context) {
        var report = ConditionEvaluationReport.get(context.getBeanFactory()).getConditionAndOutcomesBySource();
        var pool = report.get(DataSourceAutoConfiguration.class.getName() + "$PooledDataSourceConfiguration");
        for (ConditionAndOutcome one : pool) {
            if (!one.getOutcome().isMatch()) {
                String message = one.getOutcome().getMessage();
                return message.substring(message.indexOf("found beans"));
            }
        }
        return "nothing";
    }

    static String urlOf(DataSource dataSource) throws SQLException {
        try (Connection connection = dataSource.getConnection()) {
            return connection.getMetaData().getURL();
        }
    }
}
