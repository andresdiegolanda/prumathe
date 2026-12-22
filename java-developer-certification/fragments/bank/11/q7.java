import java.time.*;

public class Main {
  public static void main(String[] args) {
    var a = LocalDate.of(2026, 1, 1);
    System.out.println(a.getMonth());
    var b = LocalDate.of(2026, 0, 1);
    System.out.println(b);
  }
}
