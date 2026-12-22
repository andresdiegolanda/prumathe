public class Main {
  public static void main(String[] args) {
    String a = "Emma";
    String b = "Em" + "ma";
    final String head = "Em";
    String c = head + "ma";
    String tail = "ma";
    String d = "Em" + tail;
    System.out.println(c == d);
    System.out.println(a == b);
    System.out.println(a == d);
    System.out.println(a == c);
  }
}
