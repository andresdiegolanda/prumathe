package club.lab21;

import org.junit.jupiter.api.extension.AfterEachCallback;
import org.junit.jupiter.api.extension.BeforeEachCallback;
import org.junit.jupiter.api.extension.ExtensionContext;
import org.junit.jupiter.api.extension.ParameterContext;
import org.junit.jupiter.api.extension.ParameterResolver;

/** Code that JUnit calls around the tests of any class that asks for it. */
class ClubExtension implements BeforeEachCallback, AfterEachCallback, ParameterResolver {

    @Override
    public void beforeEach(ExtensionContext test) {
        Diary.write("extension: before");
    }

    /** JUnit asks: can you give a value for this parameter? */
    @Override
    public boolean supportsParameter(ParameterContext parameter, ExtensionContext test) {
        return parameter.getParameter().getType() == Treasury.class;
    }

    @Override
    public Object resolveParameter(ParameterContext parameter, ExtensionContext test) {
        Diary.write("extension: here is a treasury");
        Treasury treasury = new Treasury();
        treasury.collect(new Fee("Ana", 30));
        return treasury;
    }

    @Override
    public void afterEach(ExtensionContext test) {
        Diary.write("extension: after");
    }
}
