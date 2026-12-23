public class TooLate {
  public static void main(String[] args) {
    try {
      Integer.parseInt("x");
    } catch (Exception e) {
      System.out.println("general");
    } catch (NumberFormatException e) {
      System.out.println("exact");
    }
  }
}
