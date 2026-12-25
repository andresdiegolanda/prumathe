package club.lab15;

/** Collects the fees of the members. */
public interface FeeService {

    void pay(String member);

    void payBoth(String first, String second);
}
