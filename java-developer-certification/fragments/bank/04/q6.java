public class Main {
  public static void main(String[] args) {
    String a = "Lab";
    String b = a;
    b += "s";
    a = b;
    b += "!";
    System.out.println(a + " " + b);
  }
}
