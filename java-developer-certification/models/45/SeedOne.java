import java.util.List;

public class SeedOne {
  static int add(int x, int y) {
    int r = x + y;
    return r;
  }
  public static void main(String[] args) {
    var list = List.of(1, 2);
    int sum = list.stream()
        .reduce(10, SeedOne::add);
    System.out.println(sum);
  }
}
