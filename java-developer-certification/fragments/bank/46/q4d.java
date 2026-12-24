public class Main {
  public static void main(String[] args) {
    var c = System.console();
    if (c != null) {
      char[] a = c.readLine("a? ");
    }
    System.out.println("ok");
  }
}
