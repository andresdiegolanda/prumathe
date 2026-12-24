import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var s = Stream.of(1, 2);
    var t = s.map(n -> n + 1);
    System.out.println(t.toList());
  }
}
