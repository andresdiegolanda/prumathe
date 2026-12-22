import java.util.List;

public class Whole {
  static int twice(int n) {
    int r = n * 2;
    return r;
  }
  public static void main(String[] args) {
    var list = List.of(1, 2, 3, 4);
    int sum = list.stream()
        .mapToInt(Whole::twice)
        .sum();
    System.out.println(sum);
  }
}
