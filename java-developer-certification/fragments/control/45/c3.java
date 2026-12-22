import java.util.*;

public class Main {
  public static void main(String[] args) {
    List<Integer> out =
        Collections.synchronizedList(
            new ArrayList<>());
    List.of(1, 2, 3, 4)
        .parallelStream()
        .forEach(out::add);
    System.out.println(out.size());
  }
}
