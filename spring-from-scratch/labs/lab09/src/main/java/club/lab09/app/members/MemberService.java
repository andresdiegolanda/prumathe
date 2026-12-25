package club.lab09.app.members;

import org.springframework.stereotype.Service;

/** Greets a member. The mark is on the class, and the container gives it its repository. */
@Service
public class MemberService {

    private final MemberRepository repository;

    public MemberService(MemberRepository repository) {
        this.repository = repository;
    }

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }
}
