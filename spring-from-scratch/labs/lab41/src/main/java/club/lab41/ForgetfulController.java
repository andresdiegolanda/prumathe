package club.lab41;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

/** A mistake, on purpose: nobody says that the member goes in the body of the response. */
@Controller
@RequestMapping("/forgetful/members")
public class ForgetfulController {

    private final MemberStore store;
    private int calls;

    public ForgetfulController(MemberStore store) {
        this.store = store;
    }

    @GetMapping("/{id}")
    public Member byId(@PathVariable int id) {
        calls++;
        return store.byId(id);
    }

    /** How many times byId was called. */
    public int calls() {
        return calls;
    }
}
