package club.lab49;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** The members of the club. It never asks who is calling. */
@RestController
public class MemberController {

    private final List<Member> members = List.of(new Member(1, "Ana"), new Member(2, "Bruno"), new Member(3, "Carla"));

    @GetMapping("/members")
    public List<Member> all() {
        return members;
    }

    @GetMapping("/members/{id}")
    public Member one(@PathVariable int id) {
        return members.stream()
                .filter(member -> member.id() == id)
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}
