package club.lab53;

import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** The members of the club. For each one that it finds, it writes a line of level DEBUG. */
@RestController
public class MemberController {

    private static final Logger log = LoggerFactory.getLogger(MemberController.class);

    private final List<Member> members =
            List.of(new Member(1, "Ana"), new Member(2, "Bruno"), new Member(3, "Carla"));

    @GetMapping("/members")
    public List<Member> all() {
        return members;
    }

    @GetMapping("/members/{id}")
    public ResponseEntity<Member> byId(@PathVariable int id) {
        for (Member member : members) {
            if (member.id() == id) {
                log.debug("found {}", member.name());
                return ResponseEntity.ok(member);
            }
        }
        return ResponseEntity.notFound().build();
    }
}
