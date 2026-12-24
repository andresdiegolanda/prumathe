import java.time.*;
import java.time.format.*;
public class Main {
  public static void main(String[] args) {
    var one = DateTimeFormatter
        .ofPattern("H:mm");
    var two = DateTimeFormatter
        .ofPattern("HH:mm");
    var t = LocalTime.parse("09:05", one);
    System.out.print(t.format(one) + " ");
    t = LocalTime.parse("9:05", two);
    System.out.println(t);
  }
}
