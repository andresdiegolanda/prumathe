import java.util.List;

public class Seed {
  public static void main(String[] args) {
    List<Integer> list = List.of(1, 2);
    System.out.println("one stretch, from 0: " + list.stream().reduce(0, Integer::sum));
    System.out.println("parallel, from 0: " + list.parallelStream().reduce(0, Integer::sum));
    System.out.println("one stretch, from 10: " + list.stream().reduce(10, Integer::sum));
    System.out.println("parallel, from 10: " + list.parallelStream().reduce(10, Integer::sum));
  }
}
