import java.util.List;

public class Main {
  public static void main(String[] args) {
    int n = List.of(5, 8, 2, 9)
        .parallelStream()
        .filter(x -> x > 5)
        .findFirst()
        .get();
    System.out.println(n);
  }
}
