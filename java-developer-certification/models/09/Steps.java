public class Steps {
  public static void main(String[] args) {
    int x = 5;
    int r = x++ + ++x;
    System.out.println(r);
    System.out.println(x);
  }
}
