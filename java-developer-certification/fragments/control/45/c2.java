import java.util.List;
import java.util.concurrent.*;

public class Main {
  public static void main(String[] args) {
    List<Integer> list =
        new CopyOnWriteArrayList<>();
    list.add(1);
    list.add(2);
    for (int n : list) {
      list.add(n);
    }
    System.out.println(list.size());
  }
}
