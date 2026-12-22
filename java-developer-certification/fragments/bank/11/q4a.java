import java.time.*;

public class Main {
  public static void main(String[] args) {
    Period p;
    p = Period.ofMonths(1).ofDays(10);
    System.out.println(p);
  }
}
