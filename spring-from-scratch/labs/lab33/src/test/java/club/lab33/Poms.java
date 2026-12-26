package club.lab33;

import java.io.File;
import java.net.URI;
import java.nio.file.Path;
import org.apache.maven.model.Dependency;
import org.apache.maven.model.Model;
import org.apache.maven.model.Parent;
import org.apache.maven.model.Repository;
import org.apache.maven.model.building.DefaultModelBuilderFactory;
import org.apache.maven.model.building.DefaultModelBuildingRequest;
import org.apache.maven.model.building.FileModelSource;
import org.apache.maven.model.building.ModelBuildingException;
import org.apache.maven.model.building.ModelSource;
import org.apache.maven.model.resolution.ModelResolver;

/** Reads a pom.xml with the same library that Maven uses. It downloads nothing. */
class Poms {

    /** One file of the poms folder, with what it inherits and what it imports already in place. */
    static Model effective(String name) throws ModelBuildingException {
        var request = new DefaultModelBuildingRequest()
                .setPomFile(new File(URI.create(Poms.class.getResource("/poms/" + name).toString())))
                .setSystemProperties(System.getProperties())
                .setModelResolver(new LocalRepository());
        return new DefaultModelBuilderFactory().newInstance().build(request).getEffectiveModel();
    }

    /** Finds a pom in the folder where Maven left what it downloaded. */
    static class LocalRepository implements ModelResolver {

        // The jar of H2 is in repository/com/h2database/h2/version/h2-version.jar
        private final Path root = new Libraries().jar("h2").resolve("../../../../..").normalize();

        @Override
        public ModelSource resolveModel(String groupId, String artifactId, String version) {
            return new FileModelSource(root.resolve(groupId.replace('.', '/')).resolve(artifactId).resolve(version)
                    .resolve(artifactId + "-" + version + ".pom").toFile());
        }

        @Override
        public ModelSource resolveModel(Parent parent) {
            return resolveModel(parent.getGroupId(), parent.getArtifactId(), parent.getVersion());
        }

        @Override
        public ModelSource resolveModel(Dependency bom) {
            return resolveModel(bom.getGroupId(), bom.getArtifactId(), bom.getVersion());
        }

        @Override
        public void addRepository(Repository repository) {
        }

        @Override
        public void addRepository(Repository repository, boolean replace) {
        }

        @Override
        public ModelResolver newCopy() {
            return this;
        }
    }
}
