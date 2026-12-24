import java.time.*;
import java.time.format.*;
public class Main {
  public static void main(String[] args) {
    var t = LocalTime.of(9, 5);
    var f = DateTimeFormatter
        .ofPattern("yy" /* here */);
    t.format(f);
    System.out.println("ok");
  }
}
