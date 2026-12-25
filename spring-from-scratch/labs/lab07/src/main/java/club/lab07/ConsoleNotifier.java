package club.lab07;

/** For everywhere that is not production: no member receives anything. */
public class ConsoleNotifier implements Notifier {

    @Override
    public String send(String member, String text) {
        return "console, for " + member + ": " + text;
    }
}
