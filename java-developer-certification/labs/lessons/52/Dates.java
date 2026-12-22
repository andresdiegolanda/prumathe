import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class Dates {
  public static void main(String[] args) {
    LocalDate day = LocalDate.of(2026, 3, 5);
    LocalDateTime when = day.atTime(LocalTime.of(14, 7));
    System.out.println(day.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
    System.out.println(when.format(DateTimeFormatter.ofPattern("hh:mm d-M-yy")));
    System.out.println(day.format(DateTimeFormatter.ofPattern("EEEE d MMMM", Locale.of("es"))));
    System.out.println(day.format(DateTimeFormatter.ofPattern("EEEE d MMMM", Locale.US)));
    DateTimeFormatter medium = DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM);
    System.out.println(day.format(medium.withLocale(Locale.US)));
    System.out.println(day.format(medium.withLocale(Locale.GERMANY)));
    System.out.println(LocalDate.parse("05/03/2026", DateTimeFormatter.ofPattern("dd/MM/yyyy")));
    System.out.println(day.format(DateTimeFormatter.ofPattern("HH:mm")));
  }
}
