package club.lab29;

/** Writes down that somebody tried to charge a member. */
public interface AuditLog {

    void record(String member);
}
