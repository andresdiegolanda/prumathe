public class Grow {
  public static void main(String[] args) {
    String s = "Du";
    s.concat("ne");
    System.out.println(s);
    StringBuilder b;
    b = new StringBuilder("Du");
    b.append("ne");
    System.out.println(b);
  }
}
