import java.util.stream.*;

public class Main {
  public static void main(String[] args) {
    var s = Stream.of(1, 2, 3);
    s.filter(n -> n > 1);
    System.out.println(s.count());
  }
}
