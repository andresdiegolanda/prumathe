import java.util.ArrayList;
import java.util.List;

public class Wildcards {
  public static void main(String[] args) {
    List<Integer> days = List.of(14, 21);
    List<Double> fines = List.of(0.5, 1.5);
    System.out.println(sum(days) + " " + sum(fines));
    List<Number> all = new ArrayList<>();
    fill(all);
    List<Object> any = new ArrayList<>(List.of("Dune"));
    fill(any);
    System.out.println(all + " " + any + " " + count(any));
  }

  static double sum(List<? extends Number> from) {
    double total = 0;
    for (Number n : from) total += n.doubleValue();
    return total;
  }

  static void fill(List<? super Integer> to) {
    to.add(7);
    to.add(14);
  }

  static int count(List<?> any) {
    return any.size();
  }
}
