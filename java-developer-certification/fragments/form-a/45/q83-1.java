import java.util.*;
import java.util.concurrent.*;
public class Main {
  public static void main(String[] args) {
    var list = new CopyOnWriteArrayList<>(
        List.of(5, 6));
    var it = list.iterator();
    list.add(7);
    while (it.hasNext()) {
      System.out.print(it.next() + " ");
    }
    it.remove();
    System.out.println(list);
  }
}
