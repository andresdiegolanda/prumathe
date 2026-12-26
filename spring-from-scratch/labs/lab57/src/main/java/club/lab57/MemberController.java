package club.lab57;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** The members of the club. */
@RestController
public class MemberController {

    private final MemberRepository members;

    public MemberController(MemberRepository members) {
        this.members = members;
    }

    @GetMapping("/members")
    public List<Member> all() {
        return members.findAll();
    }

    @GetMapping("/members/{id}")
    public Member one(@PathVariable int id) {
        return members.findById(id).orElseThrow();
    }
}
