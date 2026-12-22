import java.time.*;

public class NoMonths {
  public static void main(String[] args) {
    var t = Instant.parse(
        "2026-06-01T00:00:00Z");
    t = t.plus(Period.ofMonths(1));
    System.out.println(t);
  }
}
