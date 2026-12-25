package club.lab01;

/** Finds members, wherever they are kept. */
public interface MemberRepository {

    Member findById(int id);
}
