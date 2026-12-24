import java.time.*;
import java.time.format.*;
public class Main {
  public static void main(String[] args) {
    var f = DateTimeFormatter
        .ofPattern("dd/mm");
    var day = LocalDate.of(2024, 5, 3);
    System.out.println(day.format(f));
  }
}
