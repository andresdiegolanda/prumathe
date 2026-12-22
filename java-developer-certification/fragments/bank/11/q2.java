import java.time.*;

public class Main {
  public static void main(String[] args) {
    var open = LocalTime.of(9, 30);
    var end = open.plusHours(8);
    open.plusMinutes(30);
    end = end.minusMinutes(15);
    System.out.println(open + " " + end);
  }
}
