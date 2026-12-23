public class Main {
  public static void main(String[] args) {
    System.out.println(of(7));
  }
  static String of(Object any) {
    return switch (any) {
      case Integer n when n > 9 -> "a";
      case Number n -> "b";
      case Integer n -> "c";
      case String s -> "d";
      default -> "e";
    };
  }
}
