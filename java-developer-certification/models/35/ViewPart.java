import java.util.*;

public class ViewPart {
  public static void main(String[] args) {
    var names = new ArrayList<String>(4);
    Collections.addAll(names,
        "Emma", "Dune", "Faust");
    var list = names.subList(1, 3);
    list.set(0, "Ulises");
    System.out.println(names);
    list.add("Odas");
    System.out.println(names);
  }
}
