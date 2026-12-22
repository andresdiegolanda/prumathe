import java.time.*;

public class Main {
  public static void main(String[] args) {
    Period p;
    p = Period.ofDays(10).plusMonths(1);
    System.out.println(p);
  }
}
