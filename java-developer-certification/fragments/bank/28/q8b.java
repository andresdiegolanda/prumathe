import java.util.List;
public class Main {
  public static void main(String[] args) {
    int n = first(List.of(14));
    System.out.println(n);
  }
  static <E> E first(List<E> all) {
    return all.get(0);
  }
}
