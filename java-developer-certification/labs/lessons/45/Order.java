import java.util.List;

public class Order {
  public static void main(String[] args) {
    List<Integer> list = List.of(1, 2, 3, 4, 5, 6);
    list.parallelStream().forEach(n -> System.out.println("~ " + n));
    list.parallelStream().forEachOrdered(n -> System.out.print(n + " "));
    System.out.println();
    System.out.println(list.parallelStream().map(n -> n * n).toList());
  }
}
