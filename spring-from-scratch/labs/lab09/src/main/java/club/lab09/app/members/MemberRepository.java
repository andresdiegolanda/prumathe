package club.lab09.app.members;

/** Finds the members of the club. */
public interface MemberRepository {

    Member findById(int id);
}
