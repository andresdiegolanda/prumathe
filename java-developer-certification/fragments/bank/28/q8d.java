import java.util.List;
public class Main {
  public static void main(String[] args) {
    int n = first(List.of(14));
    System.out.println(n);
  }
  static <T> T first(List<T> all) {
    return all.get(0);
  }
}
