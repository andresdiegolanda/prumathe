public class Main {
  public static void main(String[] args)
      throws Exception {
    var s = new StringBuffer();
    var t = new Thread(() ->
        s.append("a"));
    // here
    s.append("b");
    System.out.println(s);
  }
}
