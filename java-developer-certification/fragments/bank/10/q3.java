public class Main {
  public static void main(String[] args) {
    var b = new StringBuilder("lab");
    b.append("s").reverse();
    b.deleteCharAt(0);
    System.out.println(b);
  }
}
