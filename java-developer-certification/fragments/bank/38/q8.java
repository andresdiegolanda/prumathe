import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var a = Stream.of(4, 1, 3, 2)
        .limit(2).sorted().toList();
    var b = Stream.of(4, 1, 3, 2)
        .sorted().limit(2).toList();
    System.out.println(a + " " + b);
  }
}
