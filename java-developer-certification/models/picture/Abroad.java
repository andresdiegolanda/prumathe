import java.nio.file.*;
import java.text.*;
import java.util.*;
public class Abroad {
  static void put(String n, String text)
      throws Exception {
    Files.writeString(Path.of(n), text);
  }
  public static void main(String[] args)
      throws Exception {
    put("Msg.properties", "bye=Bye, {0}");
    put("Msg_es.properties", "hi=Hola");
    put("Msg_en.properties", "hi=Hello");
    Locale.setDefault(Locale.US);
    var asked = Locale.FRANCE;
    var b = ResourceBundle.getBundle(
        "Msg", asked);
    System.out.println(b.getString("hi"));
  }
}
