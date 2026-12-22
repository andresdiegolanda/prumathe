import java.util.ArrayList;

public class Plain {
  public static void main(String[] args) {
    var list =
        new ArrayList<String>(2);
    list.add("a");
    list.add("b");
    for (String s : list) {
      list.add(s + "!");
    }
    System.out.println(list);
  }
}
