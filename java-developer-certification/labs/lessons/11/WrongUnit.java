import java.time.*;

public class WrongUnit {
  public static void main(String[] args) {
    LocalTime open = LocalTime.of(9, 0);
    System.out.println(open.plus(Duration.ofHours(30)));
    System.out.println(open.plus(Period.ofDays(1)));
  }
}
