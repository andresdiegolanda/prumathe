package club.lab40;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Three addresses, each one with its method. What a method returns goes to the body of the response. */
@RestController
public class MemberController {

    private final CallLog calls;

    public MemberController(CallLog calls) {
        this.calls = calls;
    }

    @GetMapping("/members/1")
    public Member first() {
        calls.record();
        return new Member(1, "Ana"); // a good place for a breakpoint
    }

    @GetMapping("/greeting")
    public String greeting() {
        calls.record();
        return "Hello, Ana";
    }

    // This one also says in which format it answers.
    @GetMapping(path = "/members", produces = "application/json")
    public List<Member> all() {
        calls.record();
        return List.of(new Member(1, "Ana"), new Member(2, "Bruno"), new Member(3, "Carla"));
    }
}
