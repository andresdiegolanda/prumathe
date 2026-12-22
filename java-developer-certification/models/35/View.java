import java.util.*;

public class View {
  public static void main(String[] args) {
    String[] names =
        {"Emma", "Dune", "Faust"};
    var list = Arrays.asList(names);
    list.set(0, "Ulises");
    System.out.println(names[0]);
    list.add("Odas");
  }
}
