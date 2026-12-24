import java.util.*;
public class ListOfLists {
  public static void main(String[] args) {
    var all = List.of(
        List.of(96, 310), List.of(88));
    System.out.println(all.stream()
        .map(x -> x.size()).toList());
    System.out.println(all.stream()
        .flatMap(x -> x.stream())
        .toList());
  }
}
