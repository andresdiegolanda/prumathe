public class Main {
  public static void main(String[] args) {
    System.out.println(of(7));
  }
  static int of(Object any) {
    return switch (any) {
      case CharSequence c -> 1;
      case StringBuilder[] s -> 2;
      default -> 3;
    };
  }
}
