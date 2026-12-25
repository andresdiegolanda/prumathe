package club.lab10;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/** Asks for its repository in a private field. No constructor and no setter mention it. */
@Service
public class FieldService {

    @Autowired
    private MemberRepository repository;

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
