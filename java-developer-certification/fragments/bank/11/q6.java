import java.time.*;

public class Main {
  public static void main(String[] args) {
    var a = LocalDate.of(2026, 3, 9);
    var b = LocalDate.of(2026, 3, 11);
    var p = Period.between(a, b);
    System.out.println(p);
    var d = Duration.between(a, b);
    System.out.println(d);
  }
}
