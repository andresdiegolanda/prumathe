import java.util.*;
import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Set<String> set =
        new ConcurrentSkipListSet<>();
    var x = new Thread(() ->
        set.add("b"));
    var y = new Thread(() ->
        set.add("a"));
    x.start(); y.start();
    x.join(); y.join();
    System.out.println(set);
  }
}
