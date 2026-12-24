import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var a = Stream.of(1, 3).collect(
        Collectors.partitioningBy(
            n -> n > 5));
    var b = Stream.of(1, 3).collect(
        Collectors.groupingBy(
            n -> n > 5));
    System.out.print(a.size() + " ");
    System.out.println(b.size());
  }
}
