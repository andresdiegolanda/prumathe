public class Main {
  public static void main(String[] args) {
    String code = " b-17 ";
    code.trim();
    code = code.toUpperCase();
    code.replace('B', 'C');
    System.out.println("[" + code + "]");
  }
}
