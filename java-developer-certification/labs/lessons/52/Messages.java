import java.text.MessageFormat;
import java.util.Locale;

public class Messages {
  public static void main(String[] args) {
    Locale.setDefault(Locale.US);
    System.out.println(MessageFormat.format("{0} has {1} boxes", "Ana", 1234));
    System.out.println(MessageFormat.format("{1} for {0}", "Ana", 1234));
    System.out.println(MessageFormat.format("It's {0}", "Ana"));
    System.out.println(MessageFormat.format("It''s {0}", "Ana"));
    System.out.println(new MessageFormat("{0}", Locale.GERMANY).format(new Object[] {1234}));
  }
}
