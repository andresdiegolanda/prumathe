import java.time.*;

public class Shift {
  public static void main(String[] args) {
    LocalDate day = LocalDate.of(2026, 1, 31);
    day.plusDays(1);
    System.out.println(day);
    System.out.println(day.plusMonths(1) + " " + day.minusDays(31));
    System.out.println(LocalTime.of(23, 30).plusHours(2));
  }
}
