import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var a = Stream.of(1, 2).collect(
        Collectors.averagingInt(n -> n));
    Integer x = a;
    System.out.println(x);
  }
}
