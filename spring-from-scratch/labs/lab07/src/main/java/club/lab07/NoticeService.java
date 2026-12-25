package club.lab07;

/** Asks for some Notifier. Which one it gets depends on the active profiles. */
public class NoticeService {

    private final Notifier notifier;

    public NoticeService(Notifier notifier) {
        this.notifier = notifier;
    }

    public String feeIsDue(String member) {
        return notifier.send(member, "your fee is due");
    }
}
