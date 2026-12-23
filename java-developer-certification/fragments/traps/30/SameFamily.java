public class SameFamily {
  public static void main(String[] args) {
    try {
      Integer.parseInt("x");
    } catch (NumberFormatException
        | RuntimeException e) {
      System.out.println("taken");
    }
  }
}
