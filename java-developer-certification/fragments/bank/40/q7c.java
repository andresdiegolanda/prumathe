import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var s = Stream.of(1, 2, 3);
    int n = s.reduce(Integer::sum).sum();
    System.out.println(n);
  }
}
