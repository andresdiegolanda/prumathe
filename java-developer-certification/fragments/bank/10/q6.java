public class Main {
  public static void main(String[] args) {
    var a = new StringBuilder("Du");
    var b = a.append("ne");
    System.out.print(a.equals(b) + " ");
    System.out.println(a == b);
  }
}
