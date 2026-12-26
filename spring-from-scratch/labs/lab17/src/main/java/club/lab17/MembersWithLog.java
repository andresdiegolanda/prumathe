package club.lab17;

/** Signs up the members, with the same line of the log once more. */
public class MembersWithLog {

    public void join(String member) {
        System.out.println("log: join");
        System.out.println("joined: " + member);
    }
}
