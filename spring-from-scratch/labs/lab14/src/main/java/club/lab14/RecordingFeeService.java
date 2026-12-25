package club.lab14;

/** The wrapper: a FeeService that writes a line and passes the call on to the one it has inside. */
public class RecordingFeeService implements FeeService {

    private final FeeService inside;

    public RecordingFeeService(FeeService inside) {
        this.inside = inside;
    }

    @Override
    public void charge(String member) {
        System.out.println("record: charge " + member);
        inside.charge(member);
    }
}
