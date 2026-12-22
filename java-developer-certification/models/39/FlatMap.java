import java.util.*;

public class FlatMap {
  public static void main(String[] args) {
    List<List<Integer>> shelves =
        List.of(List.of(310, 96),
            List.of(), List.of(474));
    List<Integer> all = shelves.stream()
        .map(shelf -> shelf.size())
        .toList();
    System.out.println(all);
  }
}
