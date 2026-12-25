package club.lab10;

/** Finds members, wherever they are kept. */
public interface MemberRepository {

    Member findById(int id);
}
