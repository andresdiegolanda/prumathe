import java.util.List;
import java.util.concurrent.*;

public class Copy {
  public static void main(String[] args) {
    List<String> list =
        new CopyOnWriteArrayList<>();
    list.add("a");
    list.add("b");
    for (String s : list) {
      list.add(s + "!");
    }
    System.out.println(list);
  }
}
