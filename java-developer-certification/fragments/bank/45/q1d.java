import java.util.*;
import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Consumer<Integer> p =
        System.out::print;
    List.of(1, 2, 3).parallelStream()
        .limit(2).toList().forEach(p);
    System.out.println();
  }
}
