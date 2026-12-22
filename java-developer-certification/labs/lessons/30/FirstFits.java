public class FirstFits {
  public static void main(String[] args) {
    for (String text : new String[] {"310", "x", "0", null}) System.out.println(read(text));
  }

  static String read(String text) {
    try {
      return text.trim() + " " + 620 / Integer.parseInt(text);
    } catch (NumberFormatException e) {
      return "not a number";
    } catch (ArithmeticException | NullPointerException e) {
      return e.getClass().getSimpleName();
    } catch (RuntimeException e) {
      return "something else";
    }
  }
}
