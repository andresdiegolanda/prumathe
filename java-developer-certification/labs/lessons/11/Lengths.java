import java.time.*;

public class Lengths {
  public static void main(String[] args) {
    LocalDate from = LocalDate.of(2026, 1, 15);
    LocalDate to = LocalDate.of(2026, 3, 20);
    System.out.println(Period.between(from, to));
    System.out.println(Period.ofDays(1).ofMonths(1));
    System.out.println(Period.ofDays(45) + " " + Duration.ofMinutes(90));
    System.out.println(Duration.between(LocalTime.of(9, 0), LocalTime.of(8, 0)));
  }
}
