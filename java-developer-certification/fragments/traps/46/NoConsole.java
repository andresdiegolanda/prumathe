public class NoConsole {
  public static void main(String[] args) {
    var c = System.console();
    System.out.println(c == null);
  }
}
