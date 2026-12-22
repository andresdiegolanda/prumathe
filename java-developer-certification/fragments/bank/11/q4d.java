import java.time.*;

public class Main {
  public static void main(String[] args) {
    Period p;
    p = Period.of(1, 10, 0).normalized();
    System.out.println(p);
  }
}
