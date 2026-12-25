package club.lab10;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/** Asks for its repository in a setter, which the container calls once the object exists. */
@Service
public class SetterService {

    private MemberRepository repository;

    @Autowired
    public void setRepository(MemberRepository repository) {
        this.repository = repository;
    }

    public String greet(int id) {
        return "Hello, " + repository.findById(id).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
