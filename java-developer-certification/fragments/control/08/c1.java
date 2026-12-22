public class Main {
  public static void main(String[] args) {
    byte b = 120;
    b += 10;
    int n = Integer.MAX_VALUE;
    n++;
    System.out.println(b + " " + (n < 0));
  }
}
