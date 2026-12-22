import java.util.*;

public class ViewFixed {
  public static void main(String[] args) {
    String[] names =
        {"Emma", "Dune", "Faust"};
    var list = List.of(names);
    names[1] = "Odas";
    System.out.println(list);
    list.set(0, "Ulises");
  }
}
