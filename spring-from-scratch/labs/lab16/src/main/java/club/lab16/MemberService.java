package club.lab16;

import java.util.Map;

/** Knows the members. To write a card it asks the fee service. */
public class MemberService {

    private final Map<Integer, String> names = Map.of(1, "Ana", 2, "Bruno");
    private final FeeService fees;

    public MemberService(FeeService fees) {
        this.fees = fees;
        System.out.println("memberService created");
    }

    public String name(int id) {
        return names.get(id);
    }

    public String card(int id) {
        return name(id) + ": " + fees.status(id);
    }

    FeeService fees() {
        return fees;
    }
}
