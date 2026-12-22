public class Main {
  public static void main(String[] args) {
    int x = 2;
    int r = x++ * 2 + x--;
    System.out.println(r + " " + x);
  }
}
