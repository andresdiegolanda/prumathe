import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class Fill {
  public static void main(String[] args) throws InterruptedException {
    List<Integer> plain = new ArrayList<>();
    List<Integer> wrapped = Collections.synchronizedList(new ArrayList<>());
    Map<String, Integer> map = new ConcurrentHashMap<>();
    Runnable task = () -> {
      for (int i = 0; i < 50_000; i++) {
        wrapped.add(i);
        map.merge("turns", 1, Integer::sum);
        try {
          plain.add(i);
        } catch (IndexOutOfBoundsException e) {
          // The list was changed by the other thread halfway.
        }
      }
    };
    Thread a = new Thread(task);
    Thread b = new Thread(task);
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println("~ ArrayList: " + plain.size());
    System.out.println("synchronizedList: " + wrapped.size());
    System.out.println("ConcurrentHashMap: " + map);
  }
}
