package club.lab33;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.apache.maven.model.Dependency;
import org.apache.maven.model.Model;
import org.apache.maven.model.building.ModelBuildingException;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;

class DependencyManagementTest {

    private final Libraries libraries = new Libraries();

    /** The starter made Jackson come, and has no code of its own. */
    @Test
    @Order(2)
    void oneStarter() throws Exception {
        System.out.println(new MemberCard().of(new Member(1, "Ana")));
        System.out.println("Classes in the jar of the starter: " + libraries.classesIn("spring-boot-starter-json"));

        assertEquals("{\"id\":1,\"name\":\"Ana\"}", new MemberCard().of(new Member(1, "Ana")));
        assertEquals(0, libraries.classesIn("spring-boot-starter-json"));
    }

    /** The pom.xml of this lab asks for H2 without a version. The version comes from the BOM. */
    @Test
    @Order(3)
    void noVersion() throws Exception {
        String inTheBom = versionInTheList(Poms.effective("with-bom.xml"));

        System.out.println("In the BOM of Boot: h2 " + inTheBom);
        System.out.println("On the classpath: " + libraries.jar("h2").getFileName());

        assertEquals("1.4.200", inTheBom);
        assertEquals("h2-1.4.200.jar", libraries.jar("h2").getFileName().toString());
    }

    /** A library that is not in the BOM, without a version: Maven stops. */
    @Test
    @Order(4)
    void notInTheBom() {
        var problem = assertThrows(ModelBuildingException.class, () -> Poms.effective("unknown-library.xml"));

        String message = problem.getProblems().get(0).getMessage();
        System.out.println(message);

        assertEquals("'dependencies.dependency.version' for club:court-lights:jar is missing.", message);
    }

    /** With the parent of Boot, a property of your pom changes the version. */
    @Test
    @Order(5)
    void propertyWithParent() throws Exception {
        Model pom = Poms.effective("with-parent.xml");

        System.out.println("h2.version: " + pom.getProperties().getProperty("h2.version"));
        System.out.println("The version of h2: " + versionOfH2(pom));

        assertEquals("2.1.214", versionOfH2(pom));
    }

    /** With the BOM imported, the same property changes nothing. */
    @Test
    @Order(6)
    void propertyWithBom() throws Exception {
        Model pom = Poms.effective("with-bom.xml");

        System.out.println("h2.version: " + pom.getProperties().getProperty("h2.version"));
        System.out.println("The version of h2: " + versionOfH2(pom));

        assertEquals("2.1.214", pom.getProperties().getProperty("h2.version"));
        assertEquals("1.4.200", versionOfH2(pom));
    }

    /** What the parent brings besides the versions, and the BOM does not. */
    @Test
    @Order(7)
    void whatTheParentAdds() throws Exception {
        Model parent = Poms.effective("with-parent.xml");
        Model bom = Poms.effective("with-bom.xml");

        System.out.println("With the parent: java.version=" + parent.getProperties().getProperty("java.version")
                + ", repackage ready? " + repackages(parent));
        System.out.println("With the BOM: java.version=" + bom.getProperties().getProperty("java.version")
                + ", repackage ready? " + repackages(bom));

        assertEquals("1.8", parent.getProperties().getProperty("java.version"));
        assertTrue(repackages(parent));
        assertNull(bom.getProperties().getProperty("java.version"));
        assertFalse(repackages(bom));
    }

    /** With the BOM, an entry of your own, written before it, does change the version. */
    @Test
    void entryBeforeBom() throws Exception {
        String version = versionOfH2(Poms.effective("with-bom-and-entry.xml"));

        System.out.println("The version of h2: " + version);

        assertEquals("2.1.214", version);
    }

    /** A version written in the dependency itself wins over the one of the BOM. */
    @Test
    void ownVersion() throws Exception {
        Model pom = Poms.effective("own-version.xml");

        System.out.println("In the BOM of Boot: h2 " + versionInTheList(pom));
        System.out.println("The version of h2: " + versionOfH2(pom));

        assertEquals("1.4.200", versionInTheList(pom));
        assertEquals("2.1.214", versionOfH2(pom));
    }

    /** The version with which the project gets H2. */
    private static String versionOfH2(Model pom) {
        return h2(pom.getDependencies());
    }

    /** The version of H2 in the list of managed versions, which is not a dependency yet. */
    private static String versionInTheList(Model pom) {
        return h2(pom.getDependencyManagement().getDependencies());
    }

    private static String h2(List<Dependency> some) {
        return some.stream().filter(one -> one.getArtifactId().equals("h2")).findFirst().orElseThrow().getVersion();
    }

    /** Does spring-boot-maven-plugin have its repackage goal, the one that makes the executable jar? */
    private static boolean repackages(Model pom) {
        return pom.getBuild().getPlugins().stream()
                .filter(plugin -> plugin.getArtifactId().equals("spring-boot-maven-plugin"))
                .flatMap(plugin -> plugin.getExecutions().stream())
                .anyMatch(execution -> execution.getGoals().contains("repackage"));
    }
}
