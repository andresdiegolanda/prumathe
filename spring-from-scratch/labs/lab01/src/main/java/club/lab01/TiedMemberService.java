package club.lab01;

/** Creates what it needs: to use another repository you have to change this class. */
public class TiedMemberService {

    private final MemberRepository repository = new InMemoryMemberRepository();

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
