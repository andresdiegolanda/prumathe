package club.lab04;

/** Books a court for a member. It needs the members too. */
public class BookingService {

    private final MemberRepository repository;

    public BookingService(MemberRepository repository) {
        this.repository = repository;
    }

    public String book(int memberId, String court) {
        return court + " for " + repository.findById(memberId).name();
    }

    MemberRepository repository() {
        return repository;
    }
}
