public class Main {
  public static void main(String[] args) {
    int a = 1;
    int b = a++ + a + ++a;
    System.out.println(b + " " + a);
  }
}
