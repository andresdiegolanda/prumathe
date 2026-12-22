import java.util.ArrayList;
import java.util.List;

public class NotAllowed {
  public static void main(String[] args) {
    List<Integer> days = new ArrayList<>();
    List<Number> numbers = days;
    List<? extends Number> from = days;
    from.add(7);
    List<? super Integer> to = days;
    Integer first = to.get(0);
    Number[] array = new Integer[1];
    array[0] = 1.5;
  }
}
