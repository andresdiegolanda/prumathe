import java.util.List;

public class Split {
  static int twice(int n) {
    int r = n * 2;
    return r;
  }
  public static void main(String[] args) {
    var list = List.of(1, 2, 3, 4);
    int sum = list.parallelStream()
        .mapToInt(Split::twice)
        .sum();
    System.out.println(sum);
  }
}
