public class Main {
  public static void main(String[] args) {
    String s = " Dune ";
    s = s.strip().concat("s").concat(s);
    System.out.println("[" + s + "]");
  }
}
