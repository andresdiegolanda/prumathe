package club.lab10;

import org.springframework.stereotype.Service;

/** Asks for its repository in the constructor. It has only one, so it needs no annotation. */
@Service
public class ConstructorService {

    private final MemberRepository repository;

    public ConstructorService(MemberRepository repository) {
        this.repository = repository;
    }

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
