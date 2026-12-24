import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var m = Stream.of("a", "bb").collect(
        Collectors.groupingBy(
            s -> s.length(),
            Collectors.counting()));
    Integer n = m.get(1);
    System.out.println(n);
  }
}
