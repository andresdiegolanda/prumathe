package club.lab26;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.DuplicateKeyException;

/** It catches only what it can answer. Any other problem goes on its way up. */
public class MemberDesk {

    private final MemberRepository members;

    public MemberDesk(MemberRepository members) {
        this.members = members;
    }

    public String register(int id, String name) {
        try {
            members.add(id, name);
            return "Welcome, " + name;
        } catch (DuplicateKeyException e) {
            return "Number " + id + " is taken";
        } catch (DataIntegrityViolationException e) {
            return "Some data is missing or wrong";
        }
    }
}
