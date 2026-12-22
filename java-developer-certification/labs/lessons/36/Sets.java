import java.util.*;

public class Sets {
  public static void main(String[] args) {
    Set<String> shelf = new TreeSet<>(List.of("Emma", "Dune"));
    System.out.println(shelf.add("Faust") + " " + shelf.add("Emma") + " " + shelf);
    Set<String> read = new TreeSet<>(List.of("Emma", "Odas"));
    Set<String> both = new TreeSet<>(shelf);
    both.retainAll(read);
    Set<String> left = new TreeSet<>(shelf);
    left.removeAll(read);
    System.out.println(both + " " + left);
    System.out.println(shelf.addAll(read) + " " + shelf);
  }
}
