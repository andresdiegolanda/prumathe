package club.lab01;

/** Declares what it needs in its constructor: whoever creates it decides which repository it gets. */
public class MemberService {

    private final MemberRepository repository;

    public MemberService(MemberRepository repository) {
        this.repository = repository;
    }

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
