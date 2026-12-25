package club.lab16;

/** Knows the fees. To write a bill it asks the member service. */
public class FeeService {

    private final MemberService members;

    public FeeService(MemberService members) {
        this.members = members;
        System.out.println("feeService created");
    }

    public String status(int id) {
        return id == 1 ? "up to date" : "one fee pending";
    }

    public String bill(int id) {
        return "Bill for " + members.name(id);
    }
}
