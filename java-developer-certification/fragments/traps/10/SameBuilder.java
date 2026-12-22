public class SameBuilder {
  public static void main(String[] args) {
    var a = new StringBuilder("Du");
    var b = a.append("ne");
    b.append("!");
    System.out.println(a);
  }
}
