public class Main {
  public static void main(String[] args) {
    var c = System.console();
    if (c != null) {
      String a = c.readPassword();
    }
    System.out.println("ok");
  }
}
