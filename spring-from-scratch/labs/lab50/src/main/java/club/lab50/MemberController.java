package club.lab50;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** The members of the club. Nothing here asks who is calling: that was settled before. */
@RestController
public class MemberController {

    private final List<Member> members =
            List.of(new Member(1, "Ana"), new Member(2, "Bruno"), new Member(3, "Carla"));

    @GetMapping("/members")
    public List<Member> all() {
        return members;
    }

    @GetMapping("/members/{id}")
    public ResponseEntity<Member> one(@PathVariable int id) {
        return ResponseEntity.of(members.stream().filter(member -> member.id() == id).findFirst());
    }
}
