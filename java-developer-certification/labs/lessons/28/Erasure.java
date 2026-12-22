import java.util.ArrayList;
import java.util.List;

public class Erasure {
  public static void main(String[] args) {
    List<String> titles = new ArrayList<>();
    List<Integer> days = new ArrayList<>();
    System.out.println(titles.getClass() == days.getClass());
    System.out.println(titles.getClass().getName());
    titles.add("Dune");
    String first = titles.get(0);
    System.out.println(first);
  }
}
