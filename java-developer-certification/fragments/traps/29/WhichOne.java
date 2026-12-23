public class WhichOne {
  public static void main(String[] args) {
    String text = "7 days";
    try {
      int days = Integer.parseInt(text);
    } catch (NumberFormatException e) {
      System.out.println("not a number");
    }
  }
}
