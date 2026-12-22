import java.util.List;

public class Bounds {
  public static void main(String[] args) {
    System.out.println(longest(List.of("Emma", "Dune", "Ulysses")));
    System.out.println(max(14, 21));
    System.out.println(Bounds.<Number>first(List.of(1.5, 2)));
  }

  static <T extends CharSequence> T longest(List<T> all) {
    T best = all.get(0);
    for (T one : all) if (one.length() > best.length()) best = one;
    return best;
  }

  static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
  }

  static <T> T first(List<T> all) {
    return all.get(0);
  }
}
