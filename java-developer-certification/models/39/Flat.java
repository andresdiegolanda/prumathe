import java.util.*;

public class Flat {
  public static void main(String[] args) {
    List<List<Integer>> shelves =
        List.of(List.of(310, 96),
            List.of(), List.of(474));
    List<Integer> all = shelves.stream()
        .flatMap(shelf -> shelf.stream())
        .toList();
    System.out.println(all);
  }
}
