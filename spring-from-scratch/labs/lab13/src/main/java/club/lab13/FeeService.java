package club.lab13;

import org.springframework.beans.factory.annotation.Autowired;

/** A bean that prints one line at each station of its life. */
public class FeeService {

    private MemberRepository members;
    private int due;

    public FeeService() {
        System.out.println("constructor: members received? " + (members != null));
    }

    @Autowired
    public void setMembers(MemberRepository members) {
        this.members = members;
        System.out.println("setter: members received? " + (members != null));
    }

    /** The initMethod of ClubConfig: it needs the members, so it cannot go in the constructor. */
    public void prepare() {
        if (members.count() == 0) {
            throw new IllegalStateException("there are no members to collect from");
        }
        due = members.count() * 20;
        System.out.println("init: " + due + " to collect");
    }

    public int due() {
        System.out.println("in use: " + due + " to collect");
        return due;
    }

    /** The destroyMethod of ClubConfig. */
    public void finish() {
        System.out.println("destroy: accounts closed");
    }

    MemberRepository members() {
        return members;
    }
}
