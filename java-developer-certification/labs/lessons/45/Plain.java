import java.util.ArrayList;
import java.util.List;

public class Plain {
  public static void main(String[] args) {
    List<String> list = new ArrayList<>(List.of("a", "b"));
    for (String s : list) {
      list.add(s + "!");
    }
    System.out.println(list);
  }
}
