import java.util.*;

public class Travel {
  public static void main(String[] args) {
    var pages = List.of(310, 96, 474);
    System.out.println("ready");
    pages.stream()
        .filter(n -> n > 100)
        .map(n -> n / 10)
        .forEach(System.out::println);
  }
}
