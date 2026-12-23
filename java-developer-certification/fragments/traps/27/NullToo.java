public class NullToo {
  public static void main(String[] args) {
    Object any = null;
    System.out.println(switch (any) {
      case String s -> "text";
      default -> "other";
    });
  }
}
