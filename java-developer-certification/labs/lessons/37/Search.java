import java.util.*;

public class Search {
  public static void main(String[] args) {
    List<Integer> days = new ArrayList<>(List.of(7, 14, 21, 30));
    System.out.println(Collections.binarySearch(days, 21) + " " + Collections.binarySearch(days, 15));
    Queue<Integer> next = new PriorityQueue<>(List.of(21, 7, 30, 14));
    System.out.print(next.poll() + " " + next.poll() + " ");
    next.add(1);
    System.out.println(next.poll());
    List<String> names = Arrays.asList("dune", "Emma", null);
    names.sort(Comparator.nullsFirst(Comparator.naturalOrder()));
    System.out.println(names);
    names.sort(Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
    System.out.println(names);
  }
}
