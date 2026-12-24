import java.time.*;
import java.time.format.*;
public class NoSuchField {
  public static void main(String[] args) {
    var f = DateTimeFormatter
        .ofPattern("HH:mm");
    LocalDate.of(2024, 5, 3).format(f);
  }
}
