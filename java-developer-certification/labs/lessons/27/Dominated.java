public class Dominated {
  public static void main(String[] args) {
    System.out.println(say("Dune"));
  }

  static String say(Object any) {
    return switch (any) {
      case CharSequence c -> "text";
      case String s -> "a String";
      case Integer n -> "a number";
      case Integer n when n > 10 -> "many";
      default -> "other";
    };
  }
}
