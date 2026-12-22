import java.util.*;

public class Sequenced {
  public static void main(String[] args) {
    LinkedHashSet<String> shelf = new LinkedHashSet<>(List.of("Emma", "Dune", "Faust"));
    System.out.println(shelf.getFirst() + " " + shelf.getLast() + " " + shelf.reversed());
    shelf.addFirst("Faust");
    System.out.println(shelf);
    LinkedHashMap<String, Integer> days = new LinkedHashMap<>();
    days.put("Emma", 21);
    days.put("Dune", 14);
    days.putFirst("Odas", 7);
    System.out.println(days + " " + days.lastEntry() + " " + days.pollFirstEntry() + " " + days);
    SequencedCollection<Integer> sorted = new TreeSet<>(List.of(3, 1, 2));
    System.out.println(sorted.removeLast() + " " + sorted.reversed());
  }
}
