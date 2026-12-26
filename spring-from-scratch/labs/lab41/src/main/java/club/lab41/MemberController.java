package club.lab41;

import java.util.Comparator;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Answers the addresses that start with /members. */
@RestController
@RequestMapping("/members")
public class MemberController {

    private final MemberStore store;

    public MemberController(MemberStore store) {
        this.store = store;
    }

    /** GET /members/1: the id is a piece of the path. */
    @GetMapping("/{id}")
    public Member byId(@PathVariable int id) {
        return store.byId(id);
    }

    /** GET /members, or GET /members?order=desc: without order, it is asc. */
    @GetMapping
    public List<Member> all(@RequestParam(defaultValue = "asc") String order) {
        Comparator<Member> byName = Comparator.comparing(Member::name);
        return store.all().stream().sorted(order.equals("desc") ? byName.reversed() : byName).toList();
    }
}
