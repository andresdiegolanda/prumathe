package club.lab39;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Answers one address. It returns an object: nothing here says JSON. */
@RestController
public class MemberController {

    @GetMapping("/members/1")
    public Member first() {
        return new Member(1, "Ana");
    }
}
