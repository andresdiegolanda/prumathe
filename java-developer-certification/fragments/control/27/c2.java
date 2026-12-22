public class Main {
  public static void main(String[] args) {
    System.out.print(of(7));
    System.out.print(of("x"));
    System.out.println(of(7L));
  }
  static String of(Object any) {
    return switch (any) {
      case Integer n when n > 10 -> "A";
      case Integer n -> "B";
      case String s -> "C";
      default -> "D";
    };
  }
}
