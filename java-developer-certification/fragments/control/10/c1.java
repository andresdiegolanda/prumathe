public class Main {
  public static void main(String[] args) {
    StringBuilder b;
    b = new StringBuilder("ab");
    String s = b.append("c").toString();
    b.append("d");
    s.concat("e");
    System.out.println(s + " " + b);
  }
}
