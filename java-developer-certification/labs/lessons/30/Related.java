public class Related {
  public static void main(String[] args) {
    try {
      System.out.println(Integer.parseInt("x"));
    } catch (NumberFormatException | RuntimeException e) {
      System.out.println("either");
    }
  }
}
