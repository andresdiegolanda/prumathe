public class Main {
  public static void main(String[] args) {
    System.out.println(of(7));
  }
  static int of(Object any) {
    return switch (any) {
      case CharSequence c -> 1;
      case String s when s.isEmpty() -> 2;
      default -> 3;
    };
  }
}
