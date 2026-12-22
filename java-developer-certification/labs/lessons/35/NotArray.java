import java.util.*;

public class NotArray {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune");
    String[] wrong = names.toArray();
    int[] days = {21, 14};
    List<Integer> list = Arrays.asList(days);
    List<int> plain = new ArrayList<>();
  }
}
