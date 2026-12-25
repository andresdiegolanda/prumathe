package club.lab07;

/** In the real club it would write to the member. Here it only says so. */
public class EmailNotifier implements Notifier {

    @Override
    public String send(String member, String text) {
        return "email to " + member + ": " + text;
    }
}
