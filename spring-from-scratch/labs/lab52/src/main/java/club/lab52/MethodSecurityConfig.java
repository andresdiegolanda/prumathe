package club.lab52;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;

/** It makes Spring read the rules. Each family of annotations is enabled on its own. */
@Configuration
@EnableGlobalMethodSecurity(
        prePostEnabled = true, // @PreAuthorize and @PostAuthorize
        securedEnabled = true, // @Secured
        jsr250Enabled = true)  // @RolesAllowed
public class MethodSecurityConfig {
}
