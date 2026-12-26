package club.lab49;

import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Answers who is calling. It checks no password: a filter already did, and left the result. */
@RestController
public class WhoController {

    @GetMapping("/me")
    public Who me() {
        Authentication who = SecurityContextHolder.getContext().getAuthentication();
        List<String> authorities = who.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList();
        return new Who(who.getName(), authorities);
    }

    /** The name, and what that user was granted. */
    public record Who(String name, List<String> authorities) {
    }
}
