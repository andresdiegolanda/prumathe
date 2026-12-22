public class Main {
  public static void main(String[] args) {
    var a = new StringBuilder("a");
    var c = a.append("b");
    a = new StringBuilder("z");
    c.append("d");
    System.out.println(a + " " + c);
  }
}
