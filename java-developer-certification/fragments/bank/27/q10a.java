public class Main {
  public static void main(String[] args) {
    System.out.println(of(null));
  }
  static int of(Object any) {
    return switch (any) {
      case String s -> 1;
      default -> 3; case null -> 2;
    };
  }
}
