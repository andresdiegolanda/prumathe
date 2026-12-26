package club.lab41;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/** The same answer as MemberController.byId, with each annotation written apart. */
@Controller
@RequestMapping("/long/members")
public class LongFormController {

    private final MemberStore store;

    public LongFormController(MemberStore store) {
        this.store = store;
    }

    @RequestMapping(path = "/{id}", method = RequestMethod.GET)
    @ResponseBody
    public Member byId(@PathVariable int id) {
        return store.byId(id);
    }
}
