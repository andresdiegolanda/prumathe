import java.time.*;

public class Main {
  public static void main(String[] args) {
    var p = Period.ofYears(1).ofMonths(2);
    p = p.plusDays(3);
    System.out.println(p);
  }
}
