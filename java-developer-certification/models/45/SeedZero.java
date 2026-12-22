import java.util.List;

public class SeedZero {
  static int add(int x, int y) {
    int r = x + y;
    return r;
  }
  public static void main(String[] args) {
    var list = List.of(1, 2);
    int sum = list.parallelStream()
        .reduce(0, SeedZero::add);
    System.out.println(sum);
  }
}
