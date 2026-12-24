import java.util.*;
public class Main {
  public static void main(String[] args) {
    Optional<Integer> o =
        Optional.empty();
    System.out.println(
        o.filter(n -> n == 0).get());
  }
}
